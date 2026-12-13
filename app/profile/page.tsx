"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Circle, Download, Flame, GraduationCap, LogOut, RotateCcw, Star, Trophy, Upload } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { curriculum, getModuleProgress, totalLessons } from "@/data/curriculum";
import { BIOGRAPHY_SLUGS } from "@/lib/store";
import ThemeToggle from "@/components/ThemeToggle";
import AccountBanner from "@/components/AccountBanner";
import { getAuthErrorMessage } from "@/lib/auth-errors";

export default function ProfilePage() {
  const {
    xp,
    streak,
    level,
    completedLessons,
    completedCompanions,
    progress,
    hydrated,
    exportProgress,
    importProgress,
    resetProgress,
    authReady,
    user,
    signOut,
    cloudSyncStatus,
    cloudSyncError,
    authConfigured,
  } =
    useApp();
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<{ type: "ok" | "error"; text: string } | null>(null);
  const [logoutError, setLogoutError] = useState<string | null>(null);

  const stats = [
    { icon: Star, label: "Ümumi təcrübə xalı", value: hydrated ? xp : 0 },
    { icon: Trophy, label: "Səviyyə", value: hydrated ? level : 1 },
    { icon: Flame, label: "Ardıcıl gün sayı", value: hydrated ? streak : 0 },
    {
      icon: GraduationCap,
      label: "Tamamlanan dərslər",
      value: `${hydrated ? completedLessons.length : 0}/${totalLessons}`,
    },
    {
      icon: GraduationCap,
      label: "Tamamlanan bioqrafiyalar",
      value: `${hydrated ? completedCompanions.length : 0}/${BIOGRAPHY_SLUGS.length}`,
    },
  ];

  function handleExport() {
    const blob = new Blob([exportProgress()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `elm-yolu-ehtiyat-nusxe-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage({ type: "ok", text: "Ehtiyat nüsxə endirildi." });
  }

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const result = importProgress(await file.text());
      setMessage(result.ok ? { type: "ok", text: "İrəliləyiş uğurla bərpa edildi." } : { type: "error", text: result.error });
    } catch (error) {
      console.error("Ehtiyat nüsxə faylını oxumaq mümkün olmadı.", error);
      setMessage({
        type: "error",
        text: "Faylı oxumaq mümkün olmadı. Başqa bir JSON faylı seçib yenidən cəhd et.",
      });
    }
  }

  function handleReset() {
    if (window.confirm("Bu cihazdakı bütün irəliləyişi sıfırlamaq istəyirsən? Bu əməliyyatı geri qaytarmaq mümkün deyil.")) {
      setMessage(
        resetProgress()
          ? { type: "ok", text: "İrəliləyiş sıfırlandı." }
          : { type: "error", text: "Bu brauzerdə irəliləyişi sıfırlamaq mümkün olmadı." },
      );
    }
  }

  async function handleSignOut() {
    setLogoutError(null);
    try {
      await signOut();
    } catch (error) {
      setLogoutError(getAuthErrorMessage(error));
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold text-primary">Profilin</h1>
      <p className="mt-2 text-muted">
        {user
          ? "İrəliləyişin hesabında saxlanılır və cihazların arasında sinxronlaşdırılır."
          : authConfigured
            ? "İrəliləyişin bu brauzerdə saxlanılır. Hesab yarat ki, məlumatların cihazların arasında sinxronlaşdırılsın."
            : "İrəliləyişin bu brauzerdə saxlanılır. Firebase ayarları əlavə ediləndən sonra bulud sinxronizasiyası aktiv olacaq."}
      </p>
      <AccountBanner />
      {authReady && user && (
        <section className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4">
          <div className="min-w-0">
            <p className="font-semibold text-primary">{user.displayName || "Hesab"}</p>
            <p className="truncate text-sm text-muted">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold hover:border-gold"
          >
            <LogOut size={16} aria-hidden /> Çıxış et
          </button>
          {logoutError && <p role="alert" className="w-full text-sm text-red-600 dark:text-red-400">{logoutError}</p>}
        </section>
      )}
      <p className="mt-4 inline-flex rounded-full border border-gold/40 bg-soft px-4 py-2 text-sm font-semibold text-primary">
        Elm yolçusu — Səviyyə {hydrated ? level : 1}
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
        {stats.map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-2xl border border-border bg-card p-4 text-center shadow-sm">
            <Icon size={22} className="mx-auto text-gold" aria-hidden />
            <p className="mt-2 text-2xl font-bold">{value}</p>
            <p className="text-xs text-muted">{label}</p>
          </div>
        ))}
      </div>

      <section className="mt-8 rounded-2xl border border-border bg-card p-5 shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold text-primary">Öyrənmə siyahısı</h2>
            <p className="mt-1 text-sm text-muted">Tamamlanan dərslər və modullar üzrə irəliləyiş.</p>
          </div>
          <span className="text-sm font-medium text-muted">
            {hydrated ? completedLessons.length : 0}/{totalLessons} dərs
          </span>
        </div>
        <div className="mt-4 space-y-3">
          {curriculum.map((module) => {
            const { done, total, percent } = getModuleProgress(module, hydrated ? completedLessons : []);
            const moduleComplete = hydrated && done === total;
            return (
              <details key={module.id} className="rounded-xl border border-border bg-background">
                <summary className="flex cursor-pointer list-none items-center gap-3 p-4">
                  {moduleComplete ? (
                    <CheckCircle2 size={20} className="shrink-0 text-emerald-600" aria-hidden />
                  ) : (
                    <Circle size={20} className="shrink-0 text-muted" aria-hidden />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-primary">{module.title}</span>
                    <span className="text-xs text-muted">{done}/{total} dərs · {percent}%</span>
                  </span>
                  <span className="sr-only">{moduleComplete ? "Tamamlanıb" : "Davam edir"}</span>
                </summary>
                <ul className="space-y-1 border-t border-border px-4 py-3">
                  {module.lessons.map((lesson) => {
                    const complete = hydrated && completedLessons.includes(lesson.id);
                    return (
                      <li key={lesson.id}>
                        <Link
                          href={`/lessons/${lesson.id}`}
                          className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-soft"
                        >
                          {complete ? (
                            <CheckCircle2 size={16} className="shrink-0 text-emerald-600" aria-hidden />
                          ) : (
                            <Circle size={16} className="shrink-0 text-muted" aria-hidden />
                          )}
                          <span className={complete ? "text-primary" : "text-foreground/80"}>{lesson.title}</span>
                          <span className="sr-only">{complete ? "Tamamlanıb" : "Tamamlanmayıb"}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </details>
            );
          })}
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-border bg-card p-5 shadow-sm">
        <h2 className="font-semibold text-primary">Görünüş</h2>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm text-muted">Açıq və qaranlıq görünüş arasında keçid et</span>
          <ThemeToggle />
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-border bg-card p-5 shadow-sm">
        <h2 className="font-semibold text-primary">Ehtiyat nüsxə və bərpa</h2>
        <p className="mt-1 text-sm text-muted">
          Saxlanmış suallar: {hydrated ? progress.doubts.length : 0}. Nüsxəyə təcrübə xalları, ardıcıllıq, tamamlanmış dərslər və bioqrafiyalar, həmçinin suallar daxildir.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-fg hover:brightness-110"
          >
            <Download size={16} aria-hidden /> Ehtiyat nüsxəni endir (JSON)
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:border-gold"
          >
            <Upload size={16} aria-hidden /> Ehtiyat nüsxədən bərpa et (JSON)
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" onChange={handleImport} className="hidden" />
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-full border border-red-500/40 px-5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-500/10 dark:text-red-400"
          >
            <RotateCcw size={16} aria-hidden /> İrəliləyişi sıfırla
          </button>
        </div>
        {message && (
          <p
            role="status"
            className={`mt-4 text-sm ${message.type === "ok" ? "text-primary" : "text-red-600 dark:text-red-400"}`}
          >
            {message.text}
          </p>
        )}
      </section>
      {user && (
        <p
          role={cloudSyncStatus === "error" ? "alert" : "status"}
          className={`mt-4 text-sm ${
            cloudSyncStatus === "error" ? "text-red-600 dark:text-red-400" : "text-muted"
          }`}
        >
          {cloudSyncError ??
            (cloudSyncStatus === "syncing"
              ? "İrəliləyiş buludla sinxronlaşdırılır..."
              : cloudSyncStatus === "synced"
                ? "Bulud sinxronizasiyası aktivdir."
                : "")}
        </p>
      )}
    </div>
  );
}