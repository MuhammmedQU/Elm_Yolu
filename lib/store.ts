// Zero-backend persistence: everything lives in the browser's localStorage.
// Exposed as an external store so React can subscribe via useSyncExternalStore.

export interface Doubt {
  id: string;
  text: string;
  createdAt: string;
  category?: string;
}

export interface Progress {
  xp: number;
  streak: number;
  lastActive: string | null; // YYYY-MM-DD (local)
  completedLessons: string[];
  quizScores: Record<string, number>; // best score (0-5) per lesson
  completedCompanions: string[];
  companionQuizScores: Record<string, number>;
  doubts: Doubt[];
}

export const BIOGRAPHY_SLUGS = [
  "muhammad",
  "abu-bakr",
  "umar-ibn-al-khattab",
  "uthman-ibn-affan",
  "ali-ibn-abi-talib",
] as const;
export type BiographySlug = (typeof BIOGRAPHY_SLUGS)[number];
export const BIOGRAPHY_XP_REWARD = 50;
export const BIOGRAPHY_PASS_MARK = 0.8;

export type Theme = "light" | "dark";

export const PROGRESS_KEY = "pok:progress:v1";
export const THEME_KEY = "pok:theme";
const PROGRESS_OWNER_KEY = "pok:progress-owner:v1";
const GUEST_PROGRESS_KEY = "pok:progress:guest:v1";
const USER_PROGRESS_PREFIX = "pok:progress:user:";

export type ProgressWriteMode = "merge" | "replace" | "remote";

export const DEFAULT_PROGRESS: Progress = {
  xp: 0,
  streak: 0,
  lastActive: null,
  completedLessons: [],
  quizScores: {},
  completedCompanions: [],
  companionQuizScores: {},
  doubts: [],
};

const listeners = new Set<() => void>();
const progressListeners = new Set<(progress: Progress, mode: ProgressWriteMode) => void>();
const emit = () => listeners.forEach((l) => l());

export function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === PROGRESS_KEY || e.key === THEME_KEY || e.key === FONT_KEY || e.key === null) cb();
    if (e.key === PROGRESS_KEY || e.key === null) {
      progressListeners.forEach((listener) => listener(getProgressSnapshot(), "merge"));
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function subscribeProgressChanges(callback: (progress: Progress, mode: ProgressWriteMode) => void) {
  progressListeners.add(callback);
  return () => progressListeners.delete(callback);
}

export function progressOwner() {
  try {
    return localStorage.getItem(PROGRESS_OWNER_KEY);
  } catch {
    return null;
  }
}

/* ---------- date helpers ---------- */
function dateKey(d: Date) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}
const today = () => dateKey(new Date());
function dayDiff(a: string, b: string) {
  const [ay, am, ad] = a.split("-").map(Number);
  const [by, bm, bd] = b.split("-").map(Number);
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86_400_000);
}

/** Streak shown to the user: broken if more than one day was missed. */
export function effectiveStreak(p: Progress) {
  if (!p.lastActive) return 0;
  return dayDiff(p.lastActive, today()) <= 1 ? p.streak : 0;
}

/* ---------- sanitising (also used for imports) ---------- */
export function sanitizeProgress(input: unknown): Progress {
  const o = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0);
  const strArr = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
  const doubts = Array.isArray(o.doubts)
    ? o.doubts
        .filter(
          (d): d is Doubt =>
            !!d &&
            typeof (d as Doubt).id === "string" &&
            typeof (d as Doubt).text === "string" &&
            typeof (d as Doubt).createdAt === "string",
        )
        .map((d) => ({
          id: d.id,
          text: d.text,
          createdAt: d.createdAt,
          ...(typeof d.category === "string" ? { category: d.category } : {}),
        }))
    : [];
  const scores: Record<string, number> = {};
  if (o.quizScores && typeof o.quizScores === "object") {
    for (const [k, v] of Object.entries(o.quizScores as Record<string, unknown>)) scores[k] = num(v);
  }
  const companionScores: Record<string, number> = {};
  if (o.companionQuizScores && typeof o.companionQuizScores === "object") {
    for (const [k, v] of Object.entries(o.companionQuizScores as Record<string, unknown>)) {
      companionScores[k] = num(v);
    }
  }
  return {
    xp: num(o.xp),
    streak: num(o.streak),
    lastActive: typeof o.lastActive === "string" && /^\d{4}-\d{2}-\d{2}$/.test(o.lastActive) ? o.lastActive : null,
    completedLessons: Array.from(new Set(strArr(o.completedLessons))),
    quizScores: scores,
    completedCompanions: Array.from(new Set(strArr(o.completedCompanions))),
    companionQuizScores: companionScores,
    doubts,
  };
}

export function mergeProgress(first: Progress, second: Progress): Progress {
  const a = sanitizeProgress(first);
  const b = sanitizeProgress(second);
  const quizScores: Record<string, number> = { ...a.quizScores };
  for (const [lessonId, score] of Object.entries(b.quizScores)) {
    quizScores[lessonId] = Math.max(quizScores[lessonId] ?? 0, score);
  }
  const companionQuizScores: Record<string, number> = { ...a.companionQuizScores };
  for (const [companionId, score] of Object.entries(b.companionQuizScores)) {
    companionQuizScores[companionId] = Math.max(companionQuizScores[companionId] ?? 0, score);
  }

  const doubts = new Map<string, Doubt>();
  for (const doubt of [...b.doubts, ...a.doubts]) {
    if (!doubts.has(doubt.id)) doubts.set(doubt.id, doubt);
  }
  const combinedDoubts = [...doubts.values()].sort((left, right) =>
    right.createdAt.localeCompare(left.createdAt),
  );

  const latestActivity =
    a.lastActive && b.lastActive
      ? a.lastActive >= b.lastActive
        ? a
        : b
      : a.lastActive
        ? a
        : b;

  return {
    xp: Math.max(a.xp, b.xp),
    streak:
      a.lastActive === b.lastActive
        ? Math.max(a.streak, b.streak)
        : latestActivity.streak,
    lastActive: latestActivity.lastActive,
    completedLessons: [...new Set([...a.completedLessons, ...b.completedLessons])],
    quizScores,
    completedCompanions: [...new Set([...a.completedCompanions, ...b.completedCompanions])],
    companionQuizScores,
    doubts: combinedDoubts,
  };
}

export function progressEqual(first: Progress, second: Progress) {
  const a = sanitizeProgress(first);
  const b = sanitizeProgress(second);
  const sortedScores = (scores: Record<string, number>) =>
    Object.fromEntries(Object.entries(scores).sort(([left], [right]) => left.localeCompare(right)));
  const sortedLessons = (lessons: string[]) => [...lessons].sort();
  const sortedDoubts = (doubts: Doubt[]) =>
    [...doubts]
      .sort((left, right) => left.id.localeCompare(right.id))
      .map(({ id, text, createdAt, category }) => ({ id, text, createdAt, category }));

  return (
    a.xp === b.xp &&
    a.streak === b.streak &&
    a.lastActive === b.lastActive &&
    JSON.stringify(sortedLessons(a.completedLessons)) === JSON.stringify(sortedLessons(b.completedLessons)) &&
    JSON.stringify(sortedScores(a.quizScores)) === JSON.stringify(sortedScores(b.quizScores)) &&
    JSON.stringify(sortedLessons(a.completedCompanions)) === JSON.stringify(sortedLessons(b.completedCompanions)) &&
    JSON.stringify(sortedScores(a.companionQuizScores)) === JSON.stringify(sortedScores(b.companionQuizScores)) &&
    JSON.stringify(sortedDoubts(a.doubts)) === JSON.stringify(sortedDoubts(b.doubts))
  );
}

/* ---------- progress snapshot (cached so reference is stable) ---------- */
let rawCache: string | null | undefined;
let snapCache: Progress = DEFAULT_PROGRESS;

export function getProgressSnapshot(): Progress {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(PROGRESS_KEY);
  } catch {
    /* storage unavailable */
  }
  if (raw === rawCache) return snapCache;
  rawCache = raw;
  try {
    snapCache = raw ? sanitizeProgress(JSON.parse(raw)) : DEFAULT_PROGRESS;
  } catch {
    snapCache = DEFAULT_PROGRESS;
  }
  return snapCache;
}
export const getServerProgress = () => DEFAULT_PROGRESS;

function writeCache(key: string, progress: Progress) {
  try {
    localStorage.setItem(key, JSON.stringify(progress));
  } catch (error) {
    console.error("İrəliləyişi bu brauzerdə saxlamaq mümkün olmadı.", error);
  }
}

function readCache(key: string): Progress | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? sanitizeProgress(JSON.parse(raw)) : null;
  } catch (error) {
    console.error("Yerli irəliləyişi oxumaq mümkün olmadı.", error);
    return null;
  }
}

function write(p: Progress, mode: ProgressWriteMode = "merge"): boolean {
  let persisted = true;
  const serialized = JSON.stringify(p);
  try {
    localStorage.setItem(PROGRESS_KEY, serialized);
    rawCache = serialized;
    snapCache = p;
    const owner = progressOwner();
    writeCache(owner && owner !== "guest" ? `${USER_PROGRESS_PREFIX}${owner}` : GUEST_PROGRESS_KEY, p);
  } catch (error) {
    console.error("İrəliləyişi bu brauzerdə saxlamaq mümkün olmadı.", error);
    persisted = false;
  }
  emit();
  progressListeners.forEach((listener) => listener(p, mode));
  return persisted;
}

export function activateUserProgress(uid: string): Progress {
  const owner = progressOwner();
  const current = getProgressSnapshot();

  if (!owner || owner === "guest") {
    writeCache(GUEST_PROGRESS_KEY, current);
  } else if (owner !== uid) {
    writeCache(`${USER_PROGRESS_PREFIX}${owner}`, current);
  }

  const guest = readCache(GUEST_PROGRESS_KEY) ?? (!owner || owner === "guest" ? current : DEFAULT_PROGRESS);
  const account = owner === uid ? current : readCache(`${USER_PROGRESS_PREFIX}${uid}`) ?? DEFAULT_PROGRESS;
  const active = mergeProgress(account, guest);
  try {
    localStorage.setItem(PROGRESS_OWNER_KEY, uid);
  } catch (error) {
    console.error("Hesabın yerli irəliləyişini ayırmaq mümkün olmadı.", error);
  }
  write(active, "remote");
  return active;
}

export function deactivateUserProgress(uid: string) {
  if (progressOwner() !== uid) return;
  writeCache(`${USER_PROGRESS_PREFIX}${uid}`, getProgressSnapshot());
  try {
    localStorage.setItem(PROGRESS_OWNER_KEY, "guest");
  } catch (error) {
    console.error("Qonaq rejiminə keçmək mümkün olmadı.", error);
  }
  write(readCache(GUEST_PROGRESS_KEY) ?? DEFAULT_PROGRESS, "remote");
}

export function applyCloudProgress(progress: Progress) {
  return write(sanitizeProgress(progress), "remote");
}

/* ---------- actions ---------- */
function withActivity(p: Progress): Progress {
  const t = today();
  if (p.lastActive === t) return p;
  const streak = p.lastActive && dayDiff(p.lastActive, t) === 1 ? p.streak + 1 : 1;
  return { ...p, streak, lastActive: t };
}

export function checkIn() {
  const p = getProgressSnapshot();
  const next = withActivity(p);
  if (next !== p) write(next);
}

export function completeLesson(lessonId: string, xp: number) {
  const p = getProgressSnapshot();
  if (p.completedLessons.includes(lessonId)) return;
  write(withActivity({ ...p, xp: p.xp + xp, completedLessons: [...p.completedLessons, lessonId] }));
}

/** Record a quiz attempt. Passing (>= passMark) completes the lesson and awards XP once. */
export function submitQuiz(lessonId: string, score: number, total: number, xpReward: number, passMark: number) {
  const p = getProgressSnapshot();
  const passed = score / total >= passMark;
  const best = Math.max(p.quizScores[lessonId] ?? 0, score);
  let next: Progress = { ...p, quizScores: { ...p.quizScores, [lessonId]: best } };
  let awarded = 0;
  if (passed && !p.completedLessons.includes(lessonId)) {
    next = { ...next, xp: next.xp + xpReward, completedLessons: [...next.completedLessons, lessonId] };
    awarded = xpReward;
  }
  write(withActivity(next));
  return { passed, awarded };
}

export function submitBiographyQuiz(
  biographySlug: BiographySlug,
  score: number,
  total: number,
) {
  const p = getProgressSnapshot();
  const passed = total > 0 && score / total >= BIOGRAPHY_PASS_MARK;
  const best = Math.max(p.companionQuizScores[biographySlug] ?? 0, score);
  let next: Progress = {
    ...p,
    companionQuizScores: { ...p.companionQuizScores, [biographySlug]: best },
  };
  let awarded = 0;
  if (passed && !p.completedCompanions.includes(biographySlug)) {
    next = {
      ...next,
      xp: next.xp + BIOGRAPHY_XP_REWARD,
      completedCompanions: [...next.completedCompanions, biographySlug],
    };
    awarded = BIOGRAPHY_XP_REWARD;
  }
  write(withActivity(next));
  return { passed, awarded };
}

export function addXp(amount: number) {
  const p = getProgressSnapshot();
  write(withActivity({ ...p, xp: p.xp + Math.max(0, Math.floor(amount)) }));
}

export function addDoubt(text: string, category?: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) return false;
  const p = getProgressSnapshot();
  const doubt: Doubt = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    text: trimmed,
    createdAt: new Date().toISOString(),
    ...(category ? { category } : {}),
  };
  return write(withActivity({ ...p, doubts: [doubt, ...p.doubts] }));
}

export function resetProgress(): boolean {
  return write(DEFAULT_PROGRESS, "replace");
}

/* ---------- export / import ---------- */
export function exportProgress(): string {
  return JSON.stringify(
    { app: "path-of-knowledge", version: 1, exportedAt: new Date().toISOString(), data: getProgressSnapshot() },
    null,
    2,
  );
}

export function importProgress(json: string): { ok: true } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(json);
    if (!parsed || typeof parsed !== "object" || parsed.app !== "path-of-knowledge" || !parsed.data) {
      return { ok: false, error: "Bu fayl Elm Yolu tətbiqinin düzgün ehtiyat nüsxəsi deyil." };
    }
    if (!write(sanitizeProgress(parsed.data), "replace")) {
      return { ok: false, error: "İdxal edilmiş irəliləyişi bu brauzerdə saxlamaq mümkün olmadı." };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Faylı oxumaq mümkün olmadı. Düzgün JSON ehtiyat nüsxəsi seçdiyinə əmin ol." };
  }
}

/* ---------- theme ---------- */
export function getThemeSnapshot(): Theme {
  try {
    const t = localStorage.getItem(THEME_KEY);
    if (t === "dark" || t === "light") return t;
  } catch {
    /* ignore */
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
export const getServerTheme = (): Theme => "light";

export function setTheme(t: Theme) {
  try {
    localStorage.setItem(THEME_KEY, t);
  } catch {
    /* ignore */
  }
  emit();
}
/* ---------- reader font size ---------- */
export type FontSize = "small" | "medium" | "large";
export const FONT_KEY = "pok:fontsize";

export function getFontSizeSnapshot(): FontSize {
  try {
    const v = localStorage.getItem(FONT_KEY);
    if (v === "small" || v === "medium" || v === "large") return v;
  } catch {
    /* ignore */
  }
  return "medium";
}
export const getServerFontSize = (): FontSize => "medium";

export function setFontSize(v: FontSize) {
  try {
    localStorage.setItem(FONT_KEY, v);
  } catch {
    /* ignore */
  }
  emit();
}