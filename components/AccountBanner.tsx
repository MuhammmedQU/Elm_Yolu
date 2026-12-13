"use client";

import Link from "next/link";
import { Cloud, UserRoundPlus } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function AccountBanner() {
  const { authReady, authConfigured, user } = useApp();
  if (!authReady || user) return null;

  return (
    <aside className="mt-6 flex flex-col gap-3 rounded-2xl border border-gold/40 bg-soft p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div className="flex items-start gap-3">
        <Cloud size={21} className="mt-0.5 shrink-0 text-primary" aria-hidden />
        <div>
          <h2 className="font-semibold text-primary">
            {authConfigured ? "İrəliləyişini buludda qoru" : "Qonaq rejimindəsən"}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {authConfigured
              ? "Hesab yarat və dərslərini, xallarını, sınaq nəticələrini, eləcə də saxladığın sualları cihazların arasında sinxronlaşdır."
              : "İrəliləyişin bu cihazda saxlanılır. Firebase ayarları əlavə ediləndən sonra hesab və bulud sinxronizasiyası aktiv olacaq."}
          </p>
        </div>
      </div>
      <Link
        href="/login"
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-fg hover:brightness-110"
      >
        <UserRoundPlus size={16} aria-hidden /> {authConfigured ? "Hesab yarat" : "Hesab imkanları"}
      </Link>
    </aside>
  );
}
