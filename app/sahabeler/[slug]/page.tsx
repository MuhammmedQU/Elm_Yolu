import Link from "next/link";
import { ArrowLeft, BookOpen, Quote, ScrollText } from "lucide-react";
import { notFound } from "next/navigation";
import { biographies } from "@/data/companions";
import BiographyQuiz from "@/components/BiographyQuiz";

export function generateStaticParams() {
  return biographies.map(({ slug }) => ({ slug }));
}

export default async function BiographyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const biography = biographies.find((item) => item.slug === slug);
  if (!biography) notFound();

  return (
    <article className="mx-auto max-w-4xl px-4 py-10">
      <Link
        href="/sahabeler"
        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-primary transition hover:border-gold"
      >
        <ArrowLeft size={16} aria-hidden /> Bütün bioqrafiyalar
      </Link>

      <header className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-9">
        <p className="text-sm font-semibold uppercase tracking-widest text-gold">{biography.era}</p>
        <h1 className="mt-2 text-3xl font-bold leading-tight text-primary sm:text-4xl">{biography.title}</h1>
        <p className="mt-2 text-lg font-medium text-foreground/80">{biography.honorific}</p>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted">{biography.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {biography.virtues.map((virtue) => (
            <li key={virtue} className="rounded-full bg-soft px-3 py-1.5 text-sm font-medium text-primary">
              {virtue}
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-8 space-y-6">
        {biography.chapters.map((chapter, index) => (
          <section key={chapter.heading} className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">Fəsil {index + 1}</p>
            <h2 className="mt-1 text-xl font-bold text-primary">{chapter.heading}</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-foreground/85">
              {chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </section>
        ))}
      </div>

      <section aria-labelledby="evidence-heading" className="mt-8">
        <div className="flex items-center gap-2">
          <BookOpen size={20} className="text-gold" aria-hidden />
          <h2 id="evidence-heading" className="text-2xl font-bold text-primary">Qurandan və Səhih Sünnədən dəlillər</h2>
        </div>
        <div className="mt-4 space-y-4">
          {biography.evidence.map((item, index) => (
            <figure key={`${item.reference}-${index}`} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <figcaption className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  {item.kind === "quran" ? <BookOpen size={16} aria-hidden /> : <ScrollText size={16} aria-hidden />}
                  {item.kind === "quran" ? "Qurani-Kərim" : "Hədis"}
                </span>
                <span className="rounded-full bg-soft px-3 py-1 text-right text-xs font-semibold text-muted">{item.reference}</span>
              </figcaption>
              {item.arabic && (
                <p lang="ar" dir="rtl" className="mt-5 font-amiri text-2xl leading-loose text-primary sm:text-3xl">
                  {item.arabic}
                </p>
              )}
              <blockquote className="mt-3 border-l-2 border-gold pl-3 leading-relaxed text-foreground/85">
                {item.translation}
              </blockquote>
              {item.note && <p className="mt-3 text-sm leading-relaxed text-muted">{item.note}</p>}
            </figure>
          ))}
        </div>
      </section>

      {biography.quotes.length > 0 && (
        <section aria-labelledby="quotes-heading" className="mt-8 rounded-2xl border border-gold/40 bg-soft p-5 sm:p-7">
          <div className="flex items-center gap-2">
            <Quote size={20} className="text-gold" aria-hidden />
            <h2 id="quotes-heading" className="text-xl font-bold text-primary">Mənbəli kəlamlar</h2>
          </div>
          <div className="mt-4 space-y-4">
            {biography.quotes.map((quote) => (
              <blockquote key={`${quote.reference}-${quote.text}`} className="border-l-2 border-gold pl-4">
                <p className="text-lg leading-relaxed text-foreground">“{quote.text}”</p>
                <footer className="mt-2 text-sm text-muted">
                  {quote.attribution} <span aria-hidden>·</span> {quote.reference}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      )}

      <BiographyQuiz biography={biography} />
    </article>
  );
}
