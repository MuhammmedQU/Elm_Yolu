"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, KeyRound, Mail, UserRound } from "lucide-react";
import { getAuthErrorMessage } from "@/lib/auth-errors";
import { useApp } from "@/context/AppContext";

type AuthMode = "login" | "register";

export default function LoginPage() {
  const router = useRouter();
  const {
    authConfigured,
    authReady,
    authError,
    user,
    signIn,
    register,
    signInWithGoogle,
  } = useApp();
  const [mode, setMode] = useState<AuthMode>("login");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    if (mode === "register" && !displayName.trim()) {
      setErrorMessage("Ad və soyad boş qala bilməz.");
      return;
    }
    setBusy(true);
    try {
      if (mode === "register") {
        await register(displayName, email.trim(), password);
      } else {
        await signIn(email.trim(), password);
      }
      router.push("/profile");
    } catch (error) {
      setErrorMessage(getAuthErrorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogleSignIn() {
    setErrorMessage(null);
    setBusy(true);
    try {
      await signInWithGoogle();
      router.push("/profile");
    } catch (error) {
      setErrorMessage(getAuthErrorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-10 sm:py-16">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-primary">
        <ArrowLeft size={16} aria-hidden /> Ana səhifəyə qayıt
      </Link>

      <section className="mt-5 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-soft text-primary">
            <KeyRound size={23} aria-hidden />
          </span>
          <h1 className="mt-4 text-2xl font-bold text-primary">İrəliləyişini hesabında saxla</h1>
          <p className="mt-2 text-sm text-muted">
            Hesabına daxil ol və öyrəndiklərini bütün cihazlarında davam etdir.
          </p>
        </div>

        {!authConfigured ? (
          <div className="mt-6 space-y-4">
            <p role="status" className="rounded-xl border border-gold/40 bg-soft p-4 text-sm text-foreground/90">
              Hesab funksiyası hələ qurulmayıb. Firebase layihəsinin ayarlarını əlavə etdikdən sonra qeydiyyat və bulud sinxronizasiyası aktiv olacaq. Hələlik tətbiqdən qonaq kimi istifadə edə bilərsən.
            </p>
            <Link
              href="/lessons"
              className="inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 font-semibold text-primary-fg hover:brightness-110"
            >
              Dərslərə qonaq kimi bax
            </Link>
          </div>
        ) : user ? (
          <div className="mt-6 space-y-4 text-center">
            <p className="rounded-xl bg-soft p-4 text-sm">
              {user.displayName || user.email} hesabı ilə artıq daxil olmusan.
            </p>
            <Link
              href="/profile"
              className="inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 font-semibold text-primary-fg hover:brightness-110"
            >
              Profilə keç
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-2 rounded-full bg-soft p-1" role="tablist" aria-label="Hesab əməliyyatı">
              <button
                type="button"
                role="tab"
                aria-selected={mode === "login"}
                onClick={() => {
                  setMode("login");
                  setErrorMessage(null);
                }}
                className={`rounded-full px-3 py-2 text-sm font-semibold transition ${
                  mode === "login" ? "bg-card text-primary shadow-sm" : "text-muted"
                }`}
              >
                Daxil ol
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "register"}
                onClick={() => {
                  setMode("register");
                  setErrorMessage(null);
                }}
                className={`rounded-full px-3 py-2 text-sm font-semibold transition ${
                  mode === "register" ? "bg-card text-primary shadow-sm" : "text-muted"
                }`}
              >
                Qeydiyyatdan keç
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {mode === "register" && (
                <div>
                  <label htmlFor="display-name" className="mb-1.5 block text-sm font-medium">
                    Ad və soyad
                  </label>
                  <div className="relative">
                    <UserRound size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
                    <input
                      id="display-name"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={100}
                      value={displayName}
                      onChange={(event) => setDisplayName(event.target.value)}
                      placeholder="Adını və soyadını yaz"
                      className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                  E-poçt ünvanı
                </label>
                <div className="relative">
                  <Mail size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="ad@example.com"
                    className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="mb-1.5 block text-sm font-medium">
                  Şifrə
                </label>
                <input
                  id="password"
                  type="password"
                  autoComplete={mode === "register" ? "new-password" : "current-password"}
                  required
                  minLength={mode === "register" ? 6 : undefined}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Şifrən"
                  className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
                />
                {mode === "register" && <p className="mt-1.5 text-xs text-muted">Şifrə ən azı 6 simvol olmalıdır.</p>}
              </div>

              {(errorMessage || authError) && (
                <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/5 p-3 text-sm text-red-700 dark:text-red-300">
                  {errorMessage || authError}
                </p>
              )}

              <button
                type="submit"
                disabled={busy || !authReady}
                className="w-full rounded-full bg-primary px-5 py-3 font-semibold text-primary-fg transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {busy ? "Gözlə..." : mode === "login" ? "Daxil ol" : "Hesab yarat"}
              </button>
            </form>

            <div className="my-5 flex items-center gap-3 text-xs text-muted">
              <span className="h-px flex-1 bg-border" />
              <span>və ya</span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={busy || !authReady}
              className="flex w-full items-center justify-center gap-3 rounded-full border border-border px-5 py-3 text-sm font-semibold transition hover:border-gold hover:bg-soft disabled:cursor-not-allowed disabled:opacity-60"
            >
              <GoogleMark /> Google ilə davam et
            </button>
          </>
        )}
      </section>
    </div>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.73 6C44.43 37.97 46.98 31.9 46.98 24.55Z" />
      <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19Z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.45-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
    </svg>
  );
}
