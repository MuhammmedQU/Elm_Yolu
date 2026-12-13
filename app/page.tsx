import Link from "next/link";
import { ArrowRight, BookMarked, Brain, ListChecks, ShieldCheck, Zap } from "lucide-react";
import Roadmap from "@/components/Roadmap";

const features = [
  {
    icon: BookMarked,
    title: "Quran və Sünnə (Peyğəmbərin ﷺ yolu) əsasında mötəbər dəlillər",
    text: "Hər dərs yoxlaya biləcəyin ayə və mötəbər rəvayətlərə əsaslanır.",
  },
  {
    icon: Zap,
    title: "Qısa və anlaşıqlı dərslər",
    text: "Vaxtı az olanlar üçün beş dəqiqəlik dərslər. Hər gün az-az öyrən, ardıcıllığını qoru.",
  },
  {
    icon: ShieldCheck,
    title: "Şübhə və vəsvəsələrə qarşı bilik",
    text: "Şübhələri (şübühat) və nəfsin istəklərini (şəhəvat) tanı, qorxu ilə deyil, biliklə cavab ver.",
  },
  {
    icon: ListChecks,
    title: "İnteraktiv bilik sınaqları",
    text: "Hər dərsdən sonra özünü yoxla, təcrübə xalı qazan və öyrəndiklərini möhkəmləndir.",
  },
];

export default function Home() {
  return (
    <>
      <section className="islamic-pattern bg-emerald-deep text-white">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center md:py-24">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-gold">
            <Brain size={14} aria-hidden /> Ümmətin gəncləri üçün elm
          </p>
          <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
            Qəlbini <span className="text-gold">mötəbər biliklə</span> möhkəmləndir
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">
            Bu dövrün fitnələri (imtahan və azdırıcı təsirlər) hər ekrandan qarşımıza çıxır: zehnimizi qarışdıran şübhələr,
            nəfsimizi çəkən istəklər. Quranı və Sünnəni (Peyğəmbərin ﷺ yolunu) saleh sələflərin anlayışı ilə öyrənərək
            sarsılmaz bir təməl qur.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/lessons"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-base font-semibold text-emerald-deep shadow-lg transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Öyrənməyə başla <ArrowRight size={18} aria-hidden />
            </Link>
            <a
              href="#roadmap"
              className="rounded-full border border-white/30 px-8 py-3.5 text-base font-medium text-white transition hover:bg-white/10"
            >
              Tədris yoluna bax
            </a>
          </div>
          <p className="mt-8 text-sm italic text-white/70">
            &ldquo;Allah kimin üçün xeyir istəyərsə, ona dinin dərin anlayışını bəxş edər.&rdquo; — Səhih əl-Buxari, 71; Səhih Muslim, 1037
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16" aria-labelledby="features-title">
        <h2 id="features-title" className="text-center text-3xl font-bold text-primary">
          İmanını qorumaq və gücləndirmək üçün
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-soft text-gold">
                <Icon size={24} aria-hidden />
              </span>
              <h3 className="mt-4 font-semibold text-primary">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="roadmap" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-16" aria-labelledby="roadmap-title">
        <h2 id="roadmap-title" className="text-center text-3xl font-bold text-primary">
          Beş mərhələli elm yolu
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-muted">
          Əqidə və Tövhid (Təkallahlıq) əsaslarından müasir fitnələr (imtahan və azdırıcı təsirlər) qarşısında möhkəmlənməyə qədər — addım-addım.
        </p>
        <div className="mt-10">
          <Roadmap />
        </div>
      </section>
    </>
  );
}