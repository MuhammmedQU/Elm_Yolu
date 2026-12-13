import { BookOpen, GraduationCap, ScrollText } from "lucide-react";
import type { Evidence } from "@/data/types";

export default function EvidenceBox({ evidence }: { evidence: Evidence }) {
  const { quran, hadith, scholar } = evidence;
  return (
    <aside
      aria-labelledby="proofs-title"
      className="my-10 overflow-hidden rounded-2xl border-2 border-gold/60 bg-card shadow-sm"
    >
      <div className="flex items-center gap-2 bg-emerald-deep px-5 py-3 text-gold">
        <ScrollText size={20} aria-hidden />
        <h2 id="proofs-title" className="text-[1.05em] font-semibold tracking-wide">
          Mötəbər dəlillər və alimlərin izahları
        </h2>
      </div>
      <div className="space-y-6 p-5">
        <section>
          <h3 className="flex items-center gap-2 text-[0.8em] font-semibold uppercase tracking-widest text-gold">
            <BookOpen size={16} aria-hidden /> Qurandan
          </h3>
          <p lang="ar" dir="rtl" className="font-arabic mt-3 text-[1.7em] leading-[2] text-primary">
            {quran.arabic}
          </p>
          <p className="mt-2 italic">&ldquo;{quran.translation}&rdquo;</p>
          <p className="mt-1 text-[0.85em] font-medium text-muted">{quran.reference}</p>
        </section>
        <hr className="border-border" />
        <section>
          <h3 className="flex items-center gap-2 text-[0.8em] font-semibold uppercase tracking-widest text-gold">
            <ScrollText size={16} aria-hidden /> Sünnədən (Peyğəmbərin ﷺ yolundan)
          </h3>
          <blockquote className="mt-3 border-s-4 border-gold ps-4 italic">&ldquo;{hadith.text}&rdquo;</blockquote>
          <p className="mt-1 text-[0.85em] font-medium text-muted">{hadith.reference}</p>
        </section>
        <hr className="border-border" />
        <section>
          <h3 className="flex items-center gap-2 text-[0.8em] font-semibold uppercase tracking-widest text-gold">
            <GraduationCap size={16} aria-hidden /> Alimlərdən
          </h3>
          <blockquote className="mt-3 border-s-4 border-gold ps-4">&ldquo;{scholar.quote}&rdquo;</blockquote>
          <p className="mt-1 text-[0.85em] font-medium text-muted">
            {scholar.scholar} &mdash; <span className="italic">{scholar.source}</span>
          </p>
        </section>
      </div>
    </aside>
  );
}