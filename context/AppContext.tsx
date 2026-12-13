"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User as FirebaseUser,
} from "firebase/auth";
import * as store from "@/lib/store";
import type { Progress, ProgressWriteMode, Theme } from "@/lib/store";
import { firebaseAuth, isFirebaseConfigured } from "@/lib/firebase";
import {
  mergeCloudProgress,
  saveCloudProgress,
  subscribeToCloudProgress,
} from "@/lib/cloud-progress";
import { getAuthErrorMessage } from "@/lib/auth-errors";

interface Account {
  uid: string;
  displayName: string | null;
  email: string | null;
}

type CloudSyncStatus = "disabled" | "syncing" | "synced" | "error";

interface AppState {
  hydrated: boolean;
  progress: Progress;
  xp: number;
  streak: number;
  level: number;
  completedLessons: string[];
  completedCompanions: string[];
  companionQuizScores: Record<string, number>;
  theme: Theme;
  toggleTheme: () => void;
  completeLesson: (lessonId: string, xp: number) => void;
  submitQuiz: typeof store.submitQuiz;
  submitBiographyQuiz: typeof store.submitBiographyQuiz;
  quizScores: Record<string, number>;
  addXp: (amount: number) => void;
  addDoubt: (text: string, category?: string) => boolean;
  exportProgress: () => string;
  importProgress: typeof store.importProgress;
  resetProgress: () => boolean;
  authReady: boolean;
  authConfigured: boolean;
  user: Account | null;
  authError: string | null;
  cloudSyncStatus: CloudSyncStatus;
  cloudSyncError: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  register: (displayName: string, email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AppContext = createContext<AppState | null>(null);
const noopSubscribe = () => () => {};
const missingFirebaseError = () => new Error("Firebase ayarları tapılmadı.");

export function AppProvider({ children }: { children: ReactNode }) {
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const progress = useSyncExternalStore(store.subscribe, store.getProgressSnapshot, store.getServerProgress);
  const theme = useSyncExternalStore(store.subscribe, store.getThemeSnapshot, store.getServerTheme);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [displayNameOverride, setDisplayNameOverride] = useState<string | null>(null);
  const [authStateReady, setAuthStateReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [cloudSyncStatus, setCloudSyncStatus] = useState<CloudSyncStatus>("disabled");
  const [cloudSyncError, setCloudSyncError] = useState<string | null>(null);
  const cloudReadyRef = useRef(false);
  const activeUidRef = useRef<string | null>(null);
  const syncQueueRef = useRef<Promise<void>>(Promise.resolve());
  const authReady = authStateReady;

  const account = useMemo<Account | null>(
    () =>
      firebaseUser
        ? {
            uid: firebaseUser.uid,
            displayName: displayNameOverride ?? firebaseUser.displayName,
            email: firebaseUser.email,
          }
        : null,
    [firebaseUser, displayNameOverride],
  );

  const profile = useMemo(
    () => ({
      displayName: displayNameOverride ?? firebaseUser?.displayName ?? null,
      email: firebaseUser?.email ?? null,
    }),
    [firebaseUser, displayNameOverride],
  );

  const enqueueCloudSync = useCallback(
    (mode: Exclude<ProgressWriteMode, "remote">) => {
      const uid = firebaseUser?.uid;
      if (!uid || !cloudReadyRef.current || activeUidRef.current !== uid) return;

      setCloudSyncStatus("syncing");
      setCloudSyncError(null);
      const sync = async () => {
        if (activeUidRef.current !== uid) return;
        const attemptedProgress = store.getProgressSnapshot();
        const syncedProgress = await saveCloudProgress(uid, profile, attemptedProgress, mode);
        if (activeUidRef.current !== uid) return;

        const latestProgress = store.getProgressSnapshot();
        const reconciledProgress = store.progressEqual(latestProgress, attemptedProgress)
          ? syncedProgress
          : store.mergeProgress(latestProgress, syncedProgress);
        if (!store.progressEqual(latestProgress, reconciledProgress)) {
          store.applyCloudProgress(reconciledProgress);
        }
        setCloudSyncStatus("synced");
      };

      syncQueueRef.current = syncQueueRef.current
        .then(sync, sync)
        .catch((error: unknown) => {
          if (activeUidRef.current !== uid) return;
          console.error("Bulud irəliləyişini sinxronizasiya etmək mümkün olmadı.", error);
          setCloudSyncStatus("error");
          setCloudSyncError(
            "Buludla sinxronizasiya alınmadı. İnternet bağlantını yoxla; irəliləyiş bu cihazda saxlanılır.",
          );
        });
    },
    [firebaseUser?.uid, profile],
  );

  // Reflect theme on <html> (an inline script in layout avoids the first-paint flash).
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    store.checkIn();
  }, []);

  useEffect(() => {
    if (!firebaseAuth) {
      let active = true;
      queueMicrotask(() => {
        if (active) setAuthStateReady(true);
      });
      return () => {
        active = false;
      };
    }

    return onAuthStateChanged(
      firebaseAuth,
      (nextUser) => {
        setAuthError(null);
        setFirebaseUser(nextUser);
        setDisplayNameOverride(nextUser?.displayName ?? null);
        setCloudSyncStatus(nextUser ? "syncing" : "disabled");
        setCloudSyncError(null);
        setAuthStateReady(true);
      },
      (error) => {
        console.error("İstifadəçi hesabının vəziyyətini yoxlamaq mümkün olmadı.", error);
        setAuthError(getAuthErrorMessage(error));
        setAuthStateReady(true);
      },
    );
  }, []);

  useEffect(() => {
    if (!authReady) return;

    if (!firebaseUser) {
      cloudReadyRef.current = false;
      const owner = store.progressOwner();
      if (owner && owner !== "guest") store.deactivateUserProgress(owner);
      activeUidRef.current = null;
      return;
    }

    const uid = firebaseUser.uid;
    let active = true;
    let unsubscribeProgress = () => {};
    let unsubscribeCloud = () => {};
    activeUidRef.current = uid;
    cloudReadyRef.current = false;
    store.activateUserProgress(uid);

    const observeProgress = () => {
      unsubscribeProgress = store.subscribeProgressChanges((_progress, mode) => {
        if (mode !== "remote") enqueueCloudSync(mode);
      });
      unsubscribeCloud = subscribeToCloudProgress(
        uid,
        (cloudProgress) => {
          if (!active || activeUidRef.current !== uid) return;
          setCloudSyncStatus("synced");
          setCloudSyncError(null);
          const localProgress = store.getProgressSnapshot();
          const mergedProgress = store.mergeProgress(localProgress, cloudProgress);
          if (!store.progressEqual(localProgress, mergedProgress)) {
            store.applyCloudProgress(mergedProgress);
          }
          if (!store.progressEqual(mergedProgress, cloudProgress)) enqueueCloudSync("merge");
        },
        (error) => {
          if (!active || activeUidRef.current !== uid) return;
          console.error("Bulud irəliləyişinə qulaq asmaq mümkün olmadı.", error);
          setCloudSyncStatus("error");
          setCloudSyncError(
            "Bulud irəliləyişini oxumaq mümkün olmadı. Firebase Firestore qaydalarını və internet bağlantısını yoxla.",
          );
        },
      );
    };

    void mergeCloudProgress(uid, profile, store.getProgressSnapshot())
      .then((cloudProgress) => {
        if (!active || activeUidRef.current !== uid) return;
        const latestLocalProgress = store.getProgressSnapshot();
        const mergedProgress = store.mergeProgress(latestLocalProgress, cloudProgress);
        store.applyCloudProgress(mergedProgress);
        cloudReadyRef.current = true;
        observeProgress();
        setCloudSyncStatus("synced");
        if (!store.progressEqual(mergedProgress, cloudProgress)) enqueueCloudSync("merge");
      })
      .catch((error: unknown) => {
        if (!active || activeUidRef.current !== uid) return;
        console.error("Hesabın bulud irəliləyişini yükləmək mümkün olmadı.", error);
        cloudReadyRef.current = true;
        observeProgress();
        setCloudSyncStatus("error");
        setCloudSyncError(
          "Bulud irəliləyişini yükləmək mümkün olmadı. Firebase Firestore ayarlarını yoxla; yerli irəliləyişin qorunur.",
        );
      });

    return () => {
      active = false;
      if (activeUidRef.current === uid) {
        cloudReadyRef.current = false;
        activeUidRef.current = null;
      }
      unsubscribeProgress();
      unsubscribeCloud();
    };
  }, [authReady, firebaseUser, profile, enqueueCloudSync]);

  const toggleTheme = useCallback(
    () => store.setTheme(store.getThemeSnapshot() === "dark" ? "light" : "dark"),
    [],
  );

  const signIn = useCallback(async (email: string, password: string) => {
    if (!firebaseAuth) throw missingFirebaseError();
    await signInWithEmailAndPassword(firebaseAuth, email, password);
  }, []);

  const register = useCallback(async (displayName: string, email: string, password: string) => {
    if (!firebaseAuth) throw missingFirebaseError();
    const credential = await createUserWithEmailAndPassword(firebaseAuth, email, password);
    await updateProfile(credential.user, { displayName: displayName.trim() });
    setDisplayNameOverride(displayName.trim());
  }, []);

  const signInWithGoogle = useCallback(async () => {
    if (!firebaseAuth) throw missingFirebaseError();
    await signInWithPopup(firebaseAuth, new GoogleAuthProvider());
  }, []);

  const logOut = useCallback(async () => {
    if (!firebaseAuth) throw missingFirebaseError();
    await signOut(firebaseAuth);
  }, []);

  const value = useMemo<AppState>(
    () => ({
      hydrated,
      progress,
      xp: progress.xp,
      streak: store.effectiveStreak(progress),
      level: Math.floor(progress.xp / 100) + 1,
      completedLessons: progress.completedLessons,
      completedCompanions: progress.completedCompanions,
      companionQuizScores: progress.companionQuizScores,
      theme,
      toggleTheme,
      completeLesson: store.completeLesson,
      submitQuiz: store.submitQuiz,
      submitBiographyQuiz: store.submitBiographyQuiz,
      quizScores: progress.quizScores,
      addXp: store.addXp,
      addDoubt: store.addDoubt,
      exportProgress: store.exportProgress,
      importProgress: store.importProgress,
      resetProgress: store.resetProgress,
      authReady,
      authConfigured: isFirebaseConfigured,
      user: account,
      authError,
      cloudSyncStatus,
      cloudSyncError,
      signIn,
      register,
      signInWithGoogle,
      signOut: logOut,
    }),
    [
      hydrated,
      progress,
      theme,
      toggleTheme,
      authReady,
      account,
      authError,
      cloudSyncStatus,
      cloudSyncError,
      signIn,
      register,
      signInWithGoogle,
      logOut,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp yalnız <AppProvider> daxilində istifadə oluna bilər.");
  return ctx;
}
