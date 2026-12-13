"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { curriculum, getModuleProgress } from "@/data/curriculum";
import { useApp } from "@/context/AppContext";
import ModuleIcon from "./ModuleIcon";

export default function Roadmap() {
  const { completedLessons, hydrated } = useApp();
  const completed = hydrated ? completedLessons : [];

  return (
    <ol className="relative mx-auto max-w-3xl space-y-6">
      <span aria-hidden className="absolute bottom-6 left-6 top-6 w-0.5 bg-border md:left-1/2 md:-translate-x-1/2" />
      {curriculum.map((m, i) => {
        const { done, total, percent } = getModuleProgress(m, completed);
        const finished = done === total;
        const left = i % 2 === 0;
        return (
          <li key={m.id} className="relative pl-16 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
            <span
              className={`absolute left-0 top-2 z-10 flex h-12 w-12 items-center justify-center rounded-full border-4 border-background md:left-1/2 md:-translate-x-1/2 ${
                finished ? "bg-gold text-emerald-deep" : "bg-emerald-deep text-gold"
              }`}
            >
              {finished ? <Check size={22} aria-hidden /> : <ModuleIcon kind={m.icon} />}
            </span>
            <Link
              href={`/lessons#${m.slug}`}
              className={`group block rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-gold hover:shadow-md ${
                left ? "md:col-start-1 md:text-right" : "md:col-start-2"
              }`}
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-gold">Mərhələ {m.order}</p>
              <h3 className="mt-1 text-lg font-semibold text-primary">{m.title}</h3>
              <p className="text-sm text-muted">{m.subtitle}</p>
              <div className={`mt-3 flex items-center gap-3 ${left ? "md:flex-row-reverse" : ""}`}>
                <div
                  className="h-2 flex-1 overflow-hidden rounded-full bg-soft"
                  role="progressbar"
                  aria-valuenow={percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${m.title} üzrə irəliləyiş`}
                >
                  <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${percent}%` }} />
                </div>
                <span className="text-xs font-medium text-muted">
                  {done}/{total}
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}