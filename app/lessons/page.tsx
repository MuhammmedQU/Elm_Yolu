"use client";

import Link from "next/link";
import { CheckCircle2, ChevronRight, Clock, Flame, Lock, PlayCircle, Star } from "lucide-react";
import { allLessons, curriculum, getLessonStatus, getModuleProgress, totalLessons } from "@/data/curriculum";
import { useApp } from "@/context/AppContext";
import ModuleIcon from "@/components/ModuleIcon";
import AccountBanner from "@/components/AccountBanner";

export default function LessonsPage() {
  const { completedLessons, xp, streak, quizScores, hydrated } = useApp();
  const completed = hydrated ? completedLessons : [];
  const done = completed.length;
  const percent = Math.round((done / totalLessons) * 100);
  const current = allLessons.find((l) => !completed.includes(l.id));

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary">Dərslər</h1>
          <p className="mt-1 text-muted">Növbəti dərsi açmaq üçün sınaqdakı 5 sualdan azı 4-nə düzgün cavab ver.</p>
        </div>
        <div className="flex gap-2">
          <span className="flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold">
            <Star size={16} className="text-gold" aria-hidden />
            <span suppressHydrationWarning>{hydrated ? xp : 0}</span> təcrübə xalı
          </span>
          <span className="flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold">
            <Flame size={16} className="text-orange-500" aria-hidden />
            <span suppressHydrationWarning>{hydrated ? streak : 0}</span> ardıcıl gün
          </span>
        </div>
      </div>

      <AccountBanner />

      <section aria-label="Ümumi irəliləyiş" className="mt-6 rounded-2xl border border-border bg-card p-5 shadow-sm">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold">Ümumi irəliləyiş</span>
          <span className="text-muted">
            {done}/{totalLessons} dərs &middot; {percent}%
          </span>
        </div>
        <div
          className="mt-3 h-3 overflow-hidden rounded-full bg-soft"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Kurs üzrə ümumi irəliləyiş"
        >
          <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${percent}%` }} />
        </div>
        {hydrated && (
          <div className="mt-4">
            {current ? (
              <Link
                href={`/lessons/${current.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-fg hover:brightness-110"
              >
                {done === 0 ? "Başla" : "Davam et"}: {current.title} <ChevronRight size={16} aria-hidden />
              </Link>
            ) : (
              <p className="font-semibold text-primary">Əlhəmdulillah, bütün dərsləri tamamladın!</p>
            )}
          </div>
        )}
      </section>

      <div className="mt-8 space-y-8">
        {curriculum.map((m) => {
          const p = getModuleProgress(m, completed);
          return (
            <section key={m.id} id={m.slug} className="scroll-mt-24 rounded-2xl border border-border bg-card p-5 shadow-sm">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-deep text-gold">
                  <ModuleIcon kind={m.icon} />
                </span>
                <div className="flex-1">
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold">Modul {m.order}</p>
                  <h2 className="text-xl font-semibold text-primary">{m.title}</h2>
                  <p className="text-sm font-medium text-muted">{m.subtitle}</p>
                  <p className="mt-2 text-sm text-foreground/80">{m.description}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-soft" aria-hidden>
                      <div className="h-full rounded-full bg-gold" style={{ width: `${p.percent}%` }} />
                    </div>
                    <span className="text-xs text-muted">
                      {p.done}/{p.total}
                    </span>
                  </div>
                </div>
              </div>
              <ul className="mt-4 divide-y divide-border">
                {m.lessons.map((l) => {
                  const status = getLessonStatus(l.id, completed);
                  const best = quizScores[l.id];
                  const body = (
                    <>
                      {status === "completed" && <CheckCircle2 size={22} className="shrink-0 text-primary" aria-hidden />}
                      {status === "unlocked" && <PlayCircle size={22} className="shrink-0 text-gold" aria-hidden />}
                      {status === "locked" && <Lock size={20} className="shrink-0 text-muted" aria-hidden />}
                      <div className="min-w-0 flex-1">
                        <p className="font-medium">{l.title}</p>
                        <p className="text-sm text-muted">{l.summary}</p>
                        <p className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted">
                          <span className="flex items-center gap-1">
                            <Clock size={12} aria-hidden /> {l.readingTime}
                          </span>
                          <span className="flex items-center gap-1">
                            <Star size={12} className="text-gold" aria-hidden /> {l.xpReward} təcrübə xalı
                          </span>
                          {hydrated && status === "completed" && best !== undefined && <span>Ən yaxşı nəticə: {best}/{l.quiz.length}</span>}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                          status === "completed"
                            ? "bg-primary/15 text-primary"
                            : status === "unlocked"
                              ? "bg-gold/20 text-gold"
                              : "bg-soft text-muted"
                        }`}
                      >
                        {status === "completed" ? "Tamamlanıb" : status === "unlocked" ? "Açıqdır" : "Bağlıdır"}
                      </span>
                    </>
                  );
                  return (
                    <li key={l.id}>
                      {status === "locked" ? (
                        <div className="flex items-center gap-3 py-3 opacity-60" aria-disabled="true">
                          {body}
                        </div>
                      ) : (
                        <Link
                          href={`/lessons/${l.id}`}
                          className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-3 transition hover:bg-soft"
                        >
                          {body}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}