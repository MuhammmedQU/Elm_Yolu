'use client';

import React, { useState, useEffect } from 'react';
import { doubts, doubtCategories, type DoubtCategory } from '@/data/doubts';
import { useApp } from '@/context/AppContext';
import { Search, ShieldCheck, ChevronDown, BookOpen, Quote, Send, CheckCircle2, Tag } from 'lucide-react';

const legacyCategoryIds: Record<string, DoubtCategory> = {
  'Atheism & Deism': 'aqidah',
  'Qadar & Free Will': 'aqidah',
  'Manhaj & Takfir': 'takfir',
  'Digital Fitan & Morality': 'aqidah',
};

export default function DoubtBusterPage() {
  const { addDoubt, progress } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<DoubtCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(doubts[0]?.id || null);

  // İstifadəçinin göndərdiyi suallar
  const [newQuestion, setNewQuestion] = useState('');
  const [newCategory, setNewCategory] = useState<DoubtCategory>('aqidah');
  const [showSuccess, setShowSuccess] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);
  const submittedList = progress.doubts;

  useEffect(() => {
    try {
      const saved = localStorage.getItem('pok_submitted_doubts');
      if (!saved) return;
      const parsed: unknown = JSON.parse(saved);
      if (!Array.isArray(parsed)) {
        throw new Error('Saxlanmış sualların formatı gözlənildiyi kimi deyil.');
      }
      for (const entry of parsed) {
        if (entry && typeof entry.question === 'string') {
          const storedCategory = typeof entry.category === 'string' ? entry.category : undefined;
          const category = storedCategory
            ? doubtCategories.find((item) => item.id === storedCategory || item.label === storedCategory)?.id ??
              legacyCategoryIds[storedCategory]
            : undefined;
          if (!addDoubt(entry.question, category)) {
            console.error('Əvvəl göndərilmiş sualların hamısını bu brauzerdə saxlamaq mümkün olmadı.');
            return;
          }
        }
      }
      localStorage.removeItem('pok_submitted_doubts');
    } catch (error) {
      console.error('Əvvəl göndərilmiş sualları köçürmək mümkün olmadı.', error);
    }
  }, [addDoubt]);

  const filteredDoubts = doubts.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      item.question.toLowerCase().includes(q) ||
      item.simpleSummary.toLowerCase().includes(q) ||
      item.detailedExplanation.toLowerCase().includes(q) ||
      item.scholarlyCommentary.toLowerCase().includes(q) ||
      item.evidence.some((evidence) => evidence.text.toLowerCase().includes(q)) ||
      item.tags.some((tag) => tag.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const handleSubmitDoubt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;

    if (!addDoubt(newQuestion.trim(), newCategory)) {
      setStorageError('Sualı bu brauzerdə saxlamaq mümkün olmadı. Yaddaş yerini yoxlayıb yenidən cəhd et.');
      setShowSuccess(false);
      return;
    }
    setNewQuestion('');
    setStorageError(null);
    setShowSuccess(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 pb-24 space-y-8">
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/10 dark:bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4" />
          <span>Ağıl və iman üçün sipər</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Şübhə Qıran (Şübhələrə Cavab)
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
          Müasir şübhələrə qarşı Quran, Səhih Sünnə (Peyğəmbərin ﷺ yolu) və saleh sələflərin anlayışına əsaslanan aydın cavablar.
        </p>
      </div>

      {/* Axtarış */}
      <div className="relative">
        <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          aria-label="Şübhə və ya açar söz üzrə axtar"
          placeholder="Şübhə və ya açar söz axtar (məsələn: elm, qədər, sələf, təkfir, internet)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700"
        />
      </div>

      {/* Kateqoriya filtrləri */}
      <div className="flex flex-wrap gap-2">
        {doubtCategories.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                active
                  ? 'bg-[#0F4C3A] text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-emerald-600'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Şübhələr siyahısı */}
      <div className="space-y-4">
        {filteredDoubts.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
            <p className="text-slate-500 dark:text-slate-400">
              Uyğun şübhə tapılmadı. Başqa sözlə axtar və ya sualını aşağıda göndər.
            </p>
          </div>
        ) : (
          filteredDoubts.map((item) => {
            const isOpen = openId === item.id;
            const catLabel =
              doubtCategories.find((c) => c.id === item.category)?.label || item.category;

            return (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`doubt-${item.id}`}
                  className="w-full text-left p-5 flex items-start justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <div className="space-y-1.5">
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#C5A059]">
                      {catLabel}
                    </span>
                    <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-snug">
                      {item.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 mt-1 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-emerald-700' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div id={`doubt-${item.id}`} className="px-5 pb-6 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-4">
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 dark:border-emerald-800/60 dark:bg-emerald-950/30">
                      <h4 className="mb-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
                        Sadə Dillə Qısa İzah
                      </h4>
                      <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                        {item.simpleSummary}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                        Geniş və dəlilli təfsilat
                      </h4>
                      <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                        {item.detailedExplanation}
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F4C3A] dark:text-emerald-400">
                        <BookOpen className="w-4 h-4" />
                        <span>Quran və Sünnədən dəlillər</span>
                      </div>

                      {item.evidence.map((ev, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-emerald-950/5 dark:bg-emerald-900/20 border-l-4 border-[#0F4C3A] space-y-2"
                        >
                          <span className="inline-block text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-emerald-900/10 dark:bg-emerald-400/10 text-emerald-800 dark:text-emerald-300">
                            {ev.kind === 'quran' ? 'Quran ayəsi' : 'Hədis'}
                          </span>
                          {ev.arabic && (
                            <p
                              dir="rtl"
                              lang="ar"
                              className="text-lg sm:text-xl font-arabic text-right text-slate-900 dark:text-white leading-loose"
                            >
                              {ev.arabic}
                            </p>
                          )}
                          <p className="text-sm italic text-slate-800 dark:text-slate-100">
                            {ev.text}
                          </p>
                          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            — {ev.reference}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-800/40 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                        <Quote className="w-4 h-4" />
                        <span>Alimlərin şərhi və nəticə</span>
                      </div>
                      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {item.scholarlyCommentary}
                      </p>
                      {item.scholarlyQuotes?.map((quote) => (
                        <blockquote
                          key={quote.attribution}
                          className="border-l-2 border-amber-300 pl-3 text-sm italic text-slate-700 dark:text-slate-300"
                        >
                          “{quote.text}”
                          <span className="mt-1 block text-xs not-italic text-amber-900/80 dark:text-amber-300/80">
                            — {quote.attribution}
                          </span>
                        </blockquote>
                      ))}
                      <p className="text-xs font-medium text-amber-900/80 dark:text-amber-300/80 pt-1">
                        {item.scholarlySources}
                      </p>
                    </div>

                    {/* Açar sözlər */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <Tag className="w-3.5 h-3.5 text-slate-400 mr-1" />
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Sual göndərmə formu */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Səni düşündürən sual var?
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Sualını burada yalnız öz cihazında saxla ki, sonra araşdırasan və ya etibarlı müəllimlə müzakirə edəsən.
          </p>
        </div>

        <form onSubmit={handleSubmitDoubt} className="space-y-4">
          <div>
            <label htmlFor="doubt-category" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Mövzu kateqoriyası
            </label>
            <select
              id="doubt-category"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as DoubtCategory)}
              className="w-full sm:w-64 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white"
            >
              {doubtCategories
                .filter((c) => c.id !== 'all')
                .map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label htmlFor="doubt-question" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Sualın və ya şübhən
            </label>
            <textarea
              id="doubt-question"
              rows={3}
              required
              value={newQuestion}
              onChange={(e) => setNewQuestion(e.target.value)}
              placeholder="Sualını aydın şəkildə yaz..."
              className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-700"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F4C3A] hover:bg-emerald-900 text-white text-sm font-semibold transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>Sualı yadda saxla</span>
          </button>

          {showSuccess && (
            <div className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-400 font-medium">
              <CheckCircle2 className="w-4 h-4" />
              <span>Sualın bu cihazda saxlanıldı və irəliləyiş ehtiyat nüsxənə əlavə edildi.</span>
            </div>
          )}
          {storageError && (
            <p role="alert" className="text-sm text-red-600 dark:text-red-400">
              {storageError}
            </p>
          )}
        </form>

        {submittedList.length > 0 && (
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Saxlanmış suallar ({submittedList.length})
            </h3>
            <div className="space-y-2">
              {submittedList.map((q) => (
                <div
                  key={q.id}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800 text-sm flex justify-between gap-3"
                >
                  <div>
                    <span className="text-xs font-semibold text-[#C5A059] block">
                      {doubtCategories.find((category) => category.id === q.category)?.label ?? q.category ?? 'Saxlanmış sual'}
                    </span>
                    <p className="text-slate-800 dark:text-slate-200">{q.text}</p>
                  </div>
                  <span className="text-xs text-slate-400 shrink-0">{new Date(q.createdAt).toLocaleDateString("az-AZ")}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}