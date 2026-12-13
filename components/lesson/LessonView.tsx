"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ArrowLeft, Clock, Lightbulb, Lock, Star } from "lucide-react";
import { getLessonStatus, getModule, getPreviousLesson, type Lesson } from "@/data/curriculum";
import { useApp } from "@/context/AppContext";
import * as store from "@/lib/store";
import type { FontSize } from "@/lib/store";
import EvidenceBox from "./EvidenceBox";
import Quiz from "./Quiz";

const sizes: { value: FontSize; label: string; cls: string }[] = [
  { value: "small", label: "Kiçik", cls: "text-[15px] leading-7" },
  { value: "medium", label: "Orta", cls: "text-[17px] leading-8" },
  { value: "large", label: "Böyük", cls: "text-[20px] leading-9" },
];

export default function LessonView({ lesson }: { lesson: Lesson }) {
  const { completedLessons, hydrated } = useApp();
  const fontSize = useSyncExternalStore(store.subscribe, store.getFontSizeSnapshot, store.getServerFontSize);
  const mod = getModule(lesson.moduleId);

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10" aria-busy="true">
        <div className="h-6 w-32 animate-pulse rounded bg-soft" />
        <div className="mt-6 h-10 w-3/4 animate-pulse rounded bg-soft" />
        <div className="mt-8 space-y-3">
          <div className="h-4 animate-pulse rounded bg-soft" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-soft" />
          <div className="h-4 w-4/6 animate-pulse rounded bg-soft" />
        </div>
      </div>
    );
  }

  const status = getLessonStatus(lesson.id, completedLessons);

  if (status === "locked") {
    const prev = getPreviousLesson(lesson.id);
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-soft text-gold">
          <Lock size={30} aria-hidden />
        </span>
        <h1 className="mt-5 text-2xl font-bold text-primary">Bu dərs hələ açılmayıb</h1>
        <p className="mt-2 text-muted">
          Dərsi açmaq üçün {prev ? <strong>&ldquo;{prev.title}&rdquo;</strong> : "əvvəlki dərsin"} sınağında 5 sualdan azı 4-nə düzgün cavab ver.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          {prev && (
            <Link href={`/lessons/${prev.id}`} className="rounded-full bg-primary px-6 py-2.5 font-semibold text-primary-fg hover:brightness-110">
              Əvvəlki dərsə keç
            </Link>
          )}
          <Link href="/lessons" className="rounded-full border border-border px-6 py-2.5 font-semibold hover:border-gold">
            Bütün dərslər
          </Link>
        </div>
      </div>
    );
  }

  const cls = sizes.find((s) => s.value === fontSize)?.cls ?? sizes[1].cls;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/lessons" className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-primary">
          <ArrowLeft size={16} aria-hidden /> Bütün dərslər
        </Link>
        <div role="radiogroup" aria-label="Şrift ölçüsü" className="inline-flex overflow-hidden rounded-full border border-border bg-card text-sm">
          {sizes.map((s) => (
            <button
              key={s.value}
              type="button"
              role="radio"
              aria-checked={fontSize === s.value}
              onClick={() => store.setFontSize(s.value)}
              className={`px-3 py-1.5 font-medium transition ${
                fontSize === s.value ? "bg-primary text-primary-fg" : "hover:bg-soft"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <article className={`mt-6 ${cls}`}>
        <header>
          {mod && (
            <p className="text-[0.75em] font-semibold uppercase tracking-widest text-gold">
              Modul {mod.order} &middot; {mod.title}
            </p>
          )}
          <h1 className="mt-2 text-[1.9em] font-bold leading-tight text-primary">{lesson.title}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-4 text-[0.8em] text-muted">
            <span className="flex items-center gap-1">
              <Clock size={14} aria-hidden /> {lesson.readingTime}
            </span>
            <span className="flex items-center gap-1">
              <Star size={14} className="text-gold" aria-hidden /> {lesson.xpReward} təcrübə xalı
            </span>
            {status === "completed" && <span className="font-semibold text-primary">Tamamlanıb</span>}
          </p>
        </header>

        <div className="mt-8 space-y-8">
          {lesson.content.map((s) => (
            <section key={s.heading}>
              <h2 className="text-[1.3em] font-semibold text-primary">{s.heading}</h2>
              {s.paragraphs?.map((p, i) => (
                <p key={i} className="mt-3 text-foreground/90">
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="mt-3 list-disc space-y-2 ps-6 marker:text-gold">
                  {s.bullets.map((b, i) => (
                    <li key={i} className="text-foreground/90">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              {s.takeaway && (
                <div className="mt-4 flex gap-3 rounded-xl bg-soft p-4">
                  <Lightbulb size={22} className="mt-0.5 shrink-0 text-gold" aria-hidden />
                  <p>
                    <strong className="text-primary">Gündəlik tətbiq: </strong>
                    {s.takeaway}
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>

        <EvidenceBox evidence={lesson.evidence} />
        <p className="-mt-6 mb-8 text-[0.75em] text-muted">
          Alimlərin sözləri məna baxımından xülasə edilib. Göstərilən mənbəni yoxla və ətraflı izah üçün mötəbər alimə müraciət et.
        </p>

        <Quiz key={lesson.id} lesson={lesson} />
      </article>
    </div>
  );
}