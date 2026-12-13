"use client";

import { useState, type MouseEvent } from "react";
import { Check, CheckCircle2, ChevronDown, Search, Sparkles } from "lucide-react";
import { adhkar, adhkarCategories } from "@/data/adhkar";
import {
  getAdhkarCountSnapshot,
  getServerAdhkarCountSnapshot,
  incrementAdhkarCount,
  subscribeToAdhkarCounts,
} from "@/lib/adhkar-store";
import { useSyncExternalStore } from "react";

export default function AdhkarPage() {
  const { counts, error: storageMessage } = useSyncExternalStore(
    subscribeToAdhkarCounts,
    getAdhkarCountSnapshot,
    getServerAdhkarCountSnapshot,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [openCategory, setOpenCategory] = useState<string | null>("morning");
  const query = searchQuery.trim().toLocaleLowerCase("az");

  const categoryViews = adhkarCategories
    .map((category) => {
      const allItems = adhkar.filter((item) => item.category === category.id);
      const matchesCategory =
        !query ||
        category.title.toLocaleLowerCase("az").includes(query) ||
        category.description.toLocaleLowerCase("az").includes(query);
      const visibleItems =
        matchesCategory || !query
          ? allItems
          : allItems.filter((item) =>
              [
                item.title,
                item.transliteration,
                item.translation,
                item.virtue,
                item.source,
                item.arabic,
              ]
                .join(" ")
                .toLocaleLowerCase("az")
                .includes(query),
            );
      const completed = allItems.filter((item) => (counts[item.id] ?? 0) >= item.repetitions).length;
      return { ...category, allItems, visibleItems, completed, matchesCategory };
    })
    .filter(({ visibleItems, matchesCategory }) => !query || matchesCategory || visibleItems.length > 0);

  function toggleCategory(event: MouseEvent<HTMLElement>, categoryId: string) {
    event.preventDefault();
    setOpenCategory((current) => (current === categoryId ? null : categoryId));
  }

  return (
    <div className="mx-auto max-w-4xl space-y-7 px-4 py-10">
      <header>
        <span className="inline-flex items-center gap-2 rounded-full bg-soft px-3 py-1 text-xs font-semibold text-primary">
          <Sparkles size={15} aria-hidden /> Hisn əl-Muslim (Müsəlmanın qalası)
        </span>
        <h1 className="mt-4 text-3xl font-bold text-primary">Gündəlik Zikrlər (Əzkar)</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Mündəricatdan mövzunu seç, zikrləri oxu və gündəlik sayğacla irəliləyişini izlə. Saylar hər gün bu cihazda yenilənir.
        </p>
        <p className="mt-2 text-xs text-muted">
          Ərəb mətnini oxumağa üstünlük ver; transliterasiya yalnız kömək üçündür. Mənbə və fəzilət qeydləri hər zikrin yanında göstərilib.
        </p>
      </header>

      <label className="relative block">
        <Search
          size={19}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          aria-hidden
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          aria-label="Zikrlər arasında axtar"
          placeholder="Başlıq, dua və ya mənbə üzrə axtar..."
          className="w-full rounded-xl border border-border bg-card py-3 pl-11 pr-4 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
        />
      </label>

      {storageMessage && (
        <p
          role="status"
          className="rounded-xl border border-red-500/30 bg-red-500/5 p-3 text-sm text-red-700 dark:text-red-300"
        >
          {storageMessage} Sayğaclar bu ziyarət ərzində işləyəcək, lakin yadda saxlanmaya bilər.
        </p>
      )}

      <section aria-labelledby="adhkar-toc-title" className="space-y-4">
        <div>
          <h2 id="adhkar-toc-title" className="text-2xl font-bold text-primary">
            Mündəricat
          </h2>
          <p className="mt-1 text-sm text-muted">
            {query ? `${categoryViews.length} mövzu tapıldı.` : "Mövzunu açmaq üçün başlığa toxun."}
          </p>
        </div>

        {categoryViews.length === 0 ? (
          <p className="rounded-2xl border border-border bg-card p-6 text-center text-sm text-muted">
            Axtarışa uyğun zikr tapılmadı. Başqa sözlə axtar.
          </p>
        ) : (
          <ol className="space-y-3">
            {categoryViews.map((category) => {
              const isOpen = openCategory === category.id;
              return (
                <li key={category.id} id={`category-${category.id}`} className="scroll-mt-24">
                  <details
                    open={isOpen}
                    className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
                  >
                    <summary
                      onClick={(event) => toggleCategory(event, category.id)}
                      aria-controls={`adhkar-list-${category.id}`}
                      className="flex cursor-pointer list-none items-center gap-3 p-4 transition hover:bg-soft sm:p-5"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-deep text-sm font-bold text-gold">
                        {String(adhkarCategories.findIndex((item) => item.id === category.id) + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold leading-snug text-primary">{category.title}</span>
                        <span className="mt-1 block text-xs text-muted">
                          {category.allItems.length} zikr · {category.completed}/{category.allItems.length} tamamlandı
                        </span>
                      </span>
                      <ChevronDown
                        size={20}
                        className={`shrink-0 text-muted transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                        aria-hidden
                      />
                    </summary>

                    {isOpen && (
                      <div
                        id={`adhkar-list-${category.id}`}
                        className="space-y-4 border-t border-border p-4 sm:p-5"
                      >
                        <p className="text-sm text-muted">{category.description}</p>
                        {category.visibleItems.length === 0 ? (
                          <p className="rounded-xl bg-soft p-4 text-sm text-muted">
                            Bu mövzuda axtarışa uyğun zikr tapılmadı.
                          </p>
                        ) : (
                          category.visibleItems.map((item) => {
                            const count = counts[item.id] ?? 0;
                            const complete = count >= item.repetitions;
                            return (
                              <article
                                key={item.id}
                                className="rounded-xl border border-border bg-background p-4 sm:p-5"
                              >
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                  <h3 className="min-w-0 flex-1 text-lg font-semibold text-primary">{item.title}</h3>
                                  <button
                                    type="button"
                                    onClick={() => incrementAdhkarCount(item.id, item.repetitions)}
                                    disabled={complete}
                                    aria-label={`${item.title}: ${count}/${item.repetitions} dəfə${
                                      complete ? ", tamamlandı" : ", saymaq üçün toxun"
                                    }`}
                                    className={`inline-flex min-w-24 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${
                                      complete
                                        ? "bg-emerald-600 text-white"
                                        : "border border-border bg-soft text-primary hover:border-emerald-600"
                                    }`}
                                  >
                                    {complete && <Check size={17} aria-hidden />}
                                    {count} / {item.repetitions}
                                  </button>
                                </div>
                                <p
                                  dir="rtl"
                                  lang="ar"
                                  className="mt-5 whitespace-pre-line text-right font-arabic text-2xl leading-[2.2] text-foreground sm:text-3xl"
                                >
                                  {item.arabic}
                                </p>
                                <div className="mt-5 space-y-4">
                                  <div>
                                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted">
                                      Oxunuşu (transliterasiya)
                                    </h4>
                                    <p className="mt-1 whitespace-pre-line text-sm italic leading-relaxed text-foreground/90">
                                      {item.transliteration}
                                    </p>
                                  </div>
                                  <div>
                                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted">Mənası</h4>
                                    <p className="mt-1 text-sm leading-relaxed text-foreground/90">
                                      {item.translation}
                                    </p>
                                  </div>
                                  <div className="rounded-xl bg-soft p-4">
                                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                                      <CheckCircle2 size={15} aria-hidden /> Fəziləti və mənbəyi
                                    </h4>
                                    <p className="mt-2 text-sm leading-relaxed text-foreground/90">{item.virtue}</p>
                                    {item.countNote && (
                                      <p className="mt-2 text-xs text-muted">{item.countNote}</p>
                                    )}
                                    <a
                                      href={item.sourceUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="mt-2 inline-block text-xs font-semibold text-primary underline decoration-gold underline-offset-2"
                                    >
                                      {item.source}
                                    </a>
                                  </div>
                                </div>
                              </article>
                            );
                          })
                        )}
                      </div>
                    )}
                  </details>
                </li>
              );
            })}
          </ol>
        )}
      </section>
    </div>
  );
}
