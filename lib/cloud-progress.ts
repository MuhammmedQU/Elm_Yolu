import {
  doc,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  type Unsubscribe,
} from "firebase/firestore";
import { firestore } from "@/lib/firebase";
import { allLessons } from "@/data/curriculum";
import {
  DEFAULT_PROGRESS,
  mergeProgress,
  sanitizeProgress,
  type Progress,
  type ProgressWriteMode,
} from "@/lib/store";

const lessonRewards = new Map(allLessons.map((lesson) => [lesson.id, lesson.xpReward]));

export interface CloudAccountProfile {
  displayName: string | null;
  email: string | null;
}

function requireFirestore() {
  if (!firestore) throw new Error("Bulud yaddaşı qurulmayıb.");
  return firestore;
}

function userDocument(uid: string) {
  return doc(requireFirestore(), "users", uid);
}

function documentData(profile: CloudAccountProfile, progress: Progress) {
  return {
    displayName: profile.displayName ?? "",
    email: profile.email ?? "",
    ...sanitizeProgress(progress),
    updatedAt: serverTimestamp(),
  };
}

export async function mergeCloudProgress(
  uid: string,
  profile: CloudAccountProfile,
  localProgress: Progress,
) {
  const database = requireFirestore();
  const reference = userDocument(uid);

  return runTransaction(database, async (transaction) => {
    const snapshot = await transaction.get(reference);
    const remoteProgress = snapshot.exists() ? sanitizeProgress(snapshot.data()) : DEFAULT_PROGRESS;
    const merged = mergeProgress(localProgress, remoteProgress);
    transaction.set(reference, documentData(profile, merged), { merge: true });
    return merged;
  });
}

export async function saveCloudProgress(
  uid: string,
  profile: CloudAccountProfile,
  localProgress: Progress,
  mode: Exclude<ProgressWriteMode, "remote">,
) {
  const database = requireFirestore();
  const reference = userDocument(uid);

  return runTransaction(database, async (transaction) => {
    const snapshot = await transaction.get(reference);
    const remoteProgress = snapshot.exists() ? sanitizeProgress(snapshot.data()) : DEFAULT_PROGRESS;
    let next = sanitizeProgress(localProgress);
    if (mode === "merge") {
      const merged = mergeProgress(localProgress, remoteProgress);
      const xpFromNewLessons = localProgress.completedLessons.reduce(
        (total, lessonId) =>
          remoteProgress.completedLessons.includes(lessonId)
            ? total
            : total + (lessonRewards.get(lessonId) ?? 0),
        0,
      );
      next = {
        ...merged,
        xp: Math.max(localProgress.xp, remoteProgress.xp + xpFromNewLessons),
      };
    }
    transaction.set(reference, documentData(profile, next), { merge: true });
    return next;
  });
}

export function subscribeToCloudProgress(
  uid: string,
  onProgress: (progress: Progress) => void,
  onError: (error: Error) => void,
): Unsubscribe {
  return onSnapshot(
    userDocument(uid),
    (snapshot) => {
      if (snapshot.exists()) onProgress(sanitizeProgress(snapshot.data()));
    },
    onError,
  );
}
