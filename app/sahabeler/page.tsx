"use client";

import Link from "next/link";
import { CheckCircle2, ChevronRight, Star } from "lucide-react";
import { biographies } from "@/data/companions";
import { useApp } from "@/context/AppContext";

export default function CompanionsPage() {
  const { completedCompanions, hydrated } = useApp();
  const completed = hydrated ? completedCompanions : [];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <section className="rounded-3xl border border-border bg-primary p-6 text-primary-fg shadow-sm sm:p-9">
        <p className="text-sm font-semibold uppercase tracking-widest text-gold">Siyrə və tarix</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Peyğəmbərimiz ﷺ və Səhabələr</h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-primary-fg/85">
          Bu bölmədə əvvəlcə Allahın son elçisi Məhəmməd ﷺ, sonra isə dörd Raşidi xəlifənin həyatı,
          əxlaqı və İslam tarixindəki xidmətləri ilə tanış ol. Hər bioqrafiyanın sonunda biliklərini
          yoxla; sınaqdan keçən hər profil üçün 50 təcrübə xalı qazan.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
          <span className="rounded-full border border-primary-fg/20 px-3 py-1.5">
            {completed.length}/{biographies.length} bioqrafiya tamamlanıb
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1.5 text-gold">
            <Star size={15} aria-hidden /> Hər keçilən sınağa 50 xal
          </span>
        </div>
      </section>

      <section aria-label="Bioqrafiyalar" className="mt-8 grid gap-4 md:grid-cols-2">
        {biographies.map((biography, index) => {
          const isComplete = completed.includes(biography.slug);
          return (
            <Link
              key={biography.slug}
              href={`/sahabeler/${biography.slug}`}
              className="group rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-gold/70 hover:shadow-md sm:p-6"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-soft text-lg font-bold text-primary">
                  {index === 0 ? "ﷺ" : index}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                      {index === 0 ? "Rəsulullah ﷺ" : `${index}-ci Raşidi xəlifə`}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        isComplete ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-soft text-muted"
                      }`}
                    >
                      {isComplete && <CheckCircle2 size={13} aria-hidden />}
                      {isComplete ? "Tamamlanıb" : "Oxunmayıb"}
                    </span>
                  </div>
                  <h2 className="mt-1 text-xl font-bold text-primary">{biography.title}</h2>
                  <p className="mt-1 text-sm font-medium text-foreground/80">{biography.honorific}</p>
                  <p className="mt-2 text-xs text-muted">{biography.era}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-foreground/80">{biography.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {biography.virtues.map((virtue) => (
                  <li key={virtue} className="rounded-full border border-border px-2.5 py-1 text-xs text-muted">
                    {virtue}
                  </li>
                ))}
              </ul>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Bioqrafiyanı oxu <ChevronRight size={16} className="transition group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
