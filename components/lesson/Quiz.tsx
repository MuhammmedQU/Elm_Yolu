"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, RotateCcw, Trophy, XCircle } from "lucide-react";
import { getNextLesson, PASS_MARK, type Lesson } from "@/data/curriculum";
import { useApp } from "@/context/AppContext";

interface Result {
  score: number;
  passed: boolean;
  awarded: number;
}

export default function Quiz({ lesson }: { lesson: Lesson }) {
  const { submitQuiz, completedLessons, quizScores } = useApp();
  const total = lesson.quiz.length;
  const need = Math.ceil(total * PASS_MARK);

  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<Result | null>(null);

  const alreadyDone = completedLessons.includes(lesson.id);
  const next = getNextLesson(lesson.id);
  const q = lesson.quiz[step];
  const isLast = step === total - 1;

  function choose(i: number) {
    if (selected !== null) return;
    setSelected(i);
  }

  function advance() {
    if (selected === null) return;
    const updated = [...answers, selected];
    if (!isLast) {
      setAnswers(updated);
      setSelected(null);
      setStep(step + 1);
      return;
    }
    const score = updated.filter((a, idx) => a === lesson.quiz[idx].answer).length;
    const { passed, awarded } = submitQuiz(lesson.id, score, total, lesson.xpReward, PASS_MARK);
    setAnswers(updated);
    setResult({ score, passed, awarded });
  }

  function retry() {
    setStep(0);
    setSelected(null);
    setAnswers([]);
    setResult(null);
  }

  return (
    <section aria-labelledby="quiz-title" className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="quiz-title" className="text-[1.3em] font-bold text-primary">
          Biliklərini yoxla
        </h2>
        <span className="text-[0.8em] text-muted">
          {alreadyDone
            ? "Bu sınağı məşq üçün yenidən edə bilərsən."
            : `Keçmək və növbəti dərsi açmaq üçün ${need}/${total} suala düzgün cavab ver.`}
        </span>
      </div>
      {alreadyDone && !result && (
        <p className="mt-2 text-[0.85em] font-medium text-primary">
          <CheckCircle2 size={14} className="mr-1 inline" aria-hidden />
          Dərs tamamlanıb. Ən yaxşı nəticən: {quizScores[lesson.id] ?? total}/{total}. Təkrar sınaqlara görə əlavə təcrübə xalı verilmir.
        </p>
      )}

      {!result ? (
        <div className="mt-5">
          <div className="mb-4 flex items-center gap-3">
            <div
              className="h-2 flex-1 overflow-hidden rounded-full bg-soft"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={total}
              aria-valuenow={step + (selected !== null ? 1 : 0)}
              aria-label="Sınağın gedişi"
            >
              <div
                className="h-full rounded-full bg-gold transition-all"
                style={{ width: `${((step + (selected !== null ? 1 : 0)) / total) * 100}%` }}
              />
            </div>
            <span className="text-[0.8em] font-medium text-muted">
              Sual {step + 1}/{total}
            </span>
          </div>

          <p className="font-semibold">{q.question}</p>
          <div className="mt-4 grid gap-2.5" role="group" aria-label="Cavab variantları">
            {q.options.map((opt, i) => {
              const answered = selected !== null;
              const isCorrect = i === q.answer;
              const isChosen = i === selected;
              let style = "border-border hover:border-gold hover:bg-soft";
              if (answered && isCorrect) style = "border-emerald-500 bg-emerald-500/10";
              else if (answered && isChosen) style = "border-red-500 bg-red-500/10";
              else if (answered) style = "border-border opacity-60";
              return (
                <button
                  key={i}
                  type="button"
                  disabled={answered}
                  onClick={() => choose(i)}
                  className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-start transition ${style}`}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current text-[0.8em] font-semibold">
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="flex-1">{opt}</span>
                  {answered && isCorrect && <CheckCircle2 size={20} className="shrink-0 text-emerald-500" aria-label="Düzgün" />}
                  {answered && isChosen && !isCorrect && <XCircle size={20} className="shrink-0 text-red-500" aria-label="Səhv" />}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div role="status" className="mt-4 rounded-xl border border-gold/50 bg-soft p-4 text-[0.95em]">
              <p className="font-semibold text-primary">{selected === q.answer ? "Düzgündür!" : "Bu dəfə alınmadı."}</p>
              <p className="mt-1 text-foreground/90">{q.explanation}</p>
            </div>
          )}

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={advance}
              disabled={selected === null}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 font-semibold text-primary-fg transition enabled:hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isLast ? "Sınağı tamamla" : "Növbəti sual"} <ArrowRight size={16} aria-hidden />
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-6 text-center" role="status">
          <span
            className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${
              result.passed ? "bg-gold/20 text-gold" : "bg-red-500/10 text-red-500"
            }`}
          >
            {result.passed ? <Trophy size={32} aria-hidden /> : <XCircle size={32} aria-hidden />}
          </span>
          <p className="mt-3 text-3xl font-bold">
            {result.score}/{total}
          </p>
          {result.passed ? (
            <>
              <p className="mt-1 font-semibold text-primary">
                {result.awarded > 0
                  ? `Əla! ${result.awarded} təcrübə xalı qazandın.`
                  : "Yenidən keçdin! Təcrübə xalı yalnız bir dəfə verilir."}
              </p>
              <p className="mt-1 text-muted">
                {next ? `Növbəti dərs açıldı: ${next.title}` : "Bütün dərsləri tamamladın. Əlhəmdulillah!"}
              </p>
            </>
          ) : (
            <p className="mt-1 text-muted">
              Keçmək üçün {need}/{total} düzgün cavab verməlisən. Dərsi təkrarla və yenidən sına. Hər cəhd yeni öyrənmək fürsətidir.
            </p>
          )}
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {result.passed && next && (
              <Link
                href={`/lessons/${next.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 font-semibold text-primary-fg hover:brightness-110"
              >
                Növbəti dərs <ArrowRight size={16} aria-hidden />
              </Link>
            )}
            <button
              type="button"
              onClick={retry}
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 font-semibold hover:border-gold"
            >
              <RotateCcw size={16} aria-hidden /> {result.passed ? "Yenidən sına" : "Bir daha cəhd et"}
            </button>
            <Link href="/lessons" className="inline-flex items-center rounded-full border border-border px-6 py-2.5 font-semibold hover:border-gold">
              Bütün dərslər
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}