export interface AdhkarCountSnapshot {
  date: string;
  counts: Record<string, number>;
  error: string | null;
}

const STORAGE_KEY = "pok:adhkar:v1";
const SERVER_SNAPSHOT: AdhkarCountSnapshot = { date: "", counts: {}, error: null };
const listeners = new Set<() => void>();
let cachedDate = "";
let cachedRaw: string | null | undefined;
let cachedSnapshot: AdhkarCountSnapshot = SERVER_SNAPSHOT;

function localDateKey() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function errorText(error: unknown, fallback: string) {
  console.error("Zikr sayğacının yaddaşında xəta baş verdi.", error);
  return fallback;
}

export function getAdhkarCountSnapshot(): AdhkarCountSnapshot {
  const date = localDateKey();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (date === cachedDate && raw === cachedRaw) return cachedSnapshot;
    cachedDate = date;
    cachedRaw = raw;
    if (!raw) {
      cachedSnapshot = { date, counts: {}, error: null };
      return cachedSnapshot;
    }

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !("date" in parsed) || !("counts" in parsed)) {
      throw new Error("Saxlanmış zikr saylarının formatı düzgün deyil.");
    }
    if (parsed.date !== date || !parsed.counts || typeof parsed.counts !== "object") {
      cachedSnapshot = { date, counts: {}, error: null };
      return cachedSnapshot;
    }

    const counts: Record<string, number> = {};
    for (const [id, value] of Object.entries(parsed.counts)) {
      if (typeof value === "number" && Number.isFinite(value) && value >= 0) counts[id] = Math.floor(value);
    }
    cachedSnapshot = { date, counts, error: null };
    return cachedSnapshot;
  } catch (error) {
    const message = errorText(error, "Bu gün üçün saxlanmış zikr saylarını oxumaq mümkün olmadı.");
    if (cachedSnapshot.date === date && cachedSnapshot.error === message) return cachedSnapshot;
    cachedDate = date;
    cachedRaw = undefined;
    cachedSnapshot = {
      date,
      counts: cachedSnapshot.date === date ? cachedSnapshot.counts : {},
      error: message,
    };
    return cachedSnapshot;
  }
}

export const getServerAdhkarCountSnapshot = () => SERVER_SNAPSHOT;

export function subscribeToAdhkarCounts(callback: () => void) {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      cachedRaw = undefined;
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function incrementAdhkarCount(id: string, maximum: number) {
  const snapshot = getAdhkarCountSnapshot();
  const count = Math.min(maximum, (snapshot.counts[id] ?? 0) + 1);
  const counts = { ...snapshot.counts, [id]: count };
  const next: AdhkarCountSnapshot = { date: localDateKey(), counts, error: null };
  const serialized = JSON.stringify({ date: next.date, counts });

  try {
    localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedSnapshot = next;
  } catch (error) {
    try {
      cachedRaw = localStorage.getItem(STORAGE_KEY);
    } catch {
      cachedRaw = undefined;
    }
    cachedSnapshot = {
      ...next,
      error: errorText(error, "Bu günün zikr saylarını yadda saxlamaq mümkün olmadı."),
    };
  }
  cachedDate = next.date;
  listeners.forEach((listener) => listener());
}
