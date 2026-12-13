import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-gold">404</p>
      <h1 className="mt-4 text-3xl font-bold text-primary">Bu səhifə tapılmadı</h1>
      <p className="mt-3 text-muted">Daxil etdiyin ünvan mövcud deyil və ya səhifə köçürülüb.</p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-primary-fg hover:brightness-110"
      >
        Ana səhifəyə qayıt
      </Link>
    </div>
  );
}
