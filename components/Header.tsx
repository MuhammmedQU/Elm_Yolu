"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, LogOut, Star } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getAuthErrorMessage } from "@/lib/auth-errors";
import ThemeToggle from "./ThemeToggle";
import { isActive, navItems } from "./nav-items";

export default function Header() {
  const pathname = usePathname();
  const { xp, streak, hydrated, authReady, user, signOut } = useApp();
  const [logoutError, setLogoutError] = useState<string | null>(null);

  async function handleSignOut() {
    setLogoutError(null);
    try {
      await signOut();
    } catch (error) {
      setLogoutError(getAuthErrorMessage(error));
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold text-primary">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-deep text-lg text-gold" aria-hidden>
            ☪
          </span>
          <span className="leading-tight">
            Elm Yolu
            <span className="block text-[11px] font-normal uppercase tracking-widest text-gold">
              Sələf Mənhəci (İlk üç nəslin yolu)
            </span>
          </span>
        </Link>

        <nav aria-label="Əsas naviqasiya" className="hidden items-center gap-0.5 lg:flex">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = isActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-2 text-xs font-medium transition xl:px-2.5 xl:text-sm ${
                  active ? "bg-primary text-primary-fg" : "text-foreground/80 hover:bg-soft"
                }`}
              >
                <Icon size={16} aria-hidden />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <span
            className="flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 text-sm font-semibold"
            title="Ardıcıl öyrənmə günləri"
          >
            <Flame size={16} className="text-orange-500" aria-hidden />
            <span suppressHydrationWarning>{hydrated ? streak : 0}</span>
          </span>
          <span
            className="flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 text-sm font-semibold"
            title="Təcrübə xalları"
          >
            <Star size={16} className="text-gold" aria-hidden />
            <span suppressHydrationWarning>{hydrated ? xp : 0}</span> xal
          </span>
          {authReady && user ? (
            <div className="flex min-w-0 items-center gap-1.5">
              <span
                title={user.email ?? undefined}
                className="max-w-14 truncate text-[10px] font-medium text-muted sm:max-w-24 sm:text-xs lg:max-w-32"
              >
                {user.displayName || user.email}
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-2 text-xs font-semibold hover:border-gold sm:px-3"
              >
                <LogOut size={15} aria-hidden /> <span className="hidden sm:inline">Çıxış et</span>
              </button>
            </div>
          ) : authReady ? (
            <Link
              href="/login"
              className="rounded-full bg-primary px-3 py-2 text-xs font-semibold text-primary-fg hover:brightness-110 sm:px-4"
            >
              Daxil ol
            </Link>
          ) : null}
          <ThemeToggle />
        </div>
      </div>
      {logoutError && (
        <p role="alert" className="mx-auto max-w-6xl px-4 pb-2 text-right text-xs text-red-600 dark:text-red-400">
          {logoutError}
        </p>
      )}
    </header>
  );
}