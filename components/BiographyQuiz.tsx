"use client";

import { useState } from "react";
import { CheckCircle2, RotateCcw, Star } from "lucide-react";
import type { Biography } from "@/data/companions";
import { BIOGRAPHY_PASS_MARK, BIOGRAPHY_XP_REWARD } from "@/lib/store";
import { useApp } from "@/context/AppContext";

interface QuizResult {
  score: number;
  awarded: number;
  passed: boolean;
}

export default function BiographyQuiz({ biography }: { biography: Biography }) {
  const { hydrated, completedCompanions, companionQuizScores, submitBiographyQuiz } = useApp();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<QuizResult | null>(null);
  const complete = hydrated && completedCompanions.includes(biography.slug);
  const bestScore = hydrated ? companionQuizScores[biography.slug] : undefined;
  const allAnswered = biography.quiz.every((_, index) => answers[index] !== undefined);

  function submit() {
    const score = biography.quiz.reduce(
      (total, question, index) => total + (answers[index] === question.answer ? 1 : 0),
      0,
    );
    const outcome = submitBiographyQuiz(biography.slug, score, biography.quiz.length);
    setResult({ score, awarded: outcome.awarded, passed: outcome.passed });
  }

  function retry() {
    setAnswers({});
    setResult(null);
  }

  return (
    <section id="quiz" aria-labelledby="quiz-heading" className="mt-10 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gold">Bilik sınağı</p>
          <h2 id="quiz-heading" className="mt-1 text-2xl font-bold text-primary">Öyrəndiklərini yoxla</h2>
          <p className="mt-2 text-sm text-muted">
            5 sualdan azı 4-nə düzgün cavab verərək bioqrafiyanı tamamla və {BIOGRAPHY_XP_REWARD} təcrübə xalı qazan.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1.5 text-sm font-semibold text-primary">
          <Star size={16} className="text-gold" aria-hidden />{" "}
          {Math.ceil(BIOGRAPHY_PASS_MARK * biography.quiz.length)}/{biography.quiz.length} keçid həddi
        </span>
      </div>

      {complete && (
        <p className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
          <CheckCircle2 size={18} aria-hidden /> Bu bioqrafiya tamamlanıb.
          {bestScore !== undefined && <span>Ən yaxşı nəticən: {bestScore}/{biography.quiz.length}.</span>}
        </p>
      )}

      <div className="mt-6 space-y-5">
        {biography.quiz.map((question, questionIndex) => (
          <fieldset key={question.question} disabled={result !== null} className="rounded-2xl border border-border p-4 sm:p-5">
            <legend className="px-1 font-semibold text-foreground">
              <span className="mr-2 text-gold">{questionIndex + 1}.</span>{question.question}
            </legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {question.options.map((option, optionIndex) => {
                const selected = answers[questionIndex] === optionIndex;
                const isCorrect = result !== null && optionIndex === question.answer;
                const isWrongSelection = result !== null && selected && !isCorrect;
                return (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-start gap-2 rounded-xl border px-3 py-2.5 text-sm transition ${
                      isCorrect
                        ? "border-emerald-500 bg-emerald-500/10"
                        : isWrongSelection
                          ? "border-red-500 bg-red-500/10"
                          : selected
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-gold"
                    } ${result ? "cursor-default" : ""}`}
                  >
                    <input
                      type="radio"
                      name={`${biography.slug}-question-${questionIndex}`}
                      value={optionIndex}
                      checked={selected}
                      onChange={() => setAnswers((current) => ({ ...current, [questionIndex]: optionIndex }))}
                      className="mt-0.5 accent-[var(--color-primary)]"
                    />
                    <span>{option}</span>
                  </label>
                );
              })}
            </div>
            {result && (
              <p className="mt-3 text-sm leading-relaxed text-muted">
                <span className="font-semibold text-primary">İzah:</span> {question.explanation}
              </p>
            )}
          </fieldset>
        ))}
      </div>

      {result ? (
        <div className="mt-6 rounded-2xl border border-border bg-soft p-4" role="status">
          <p className="font-semibold text-primary">
            Nəticən: {result.score}/{biography.quiz.length} — {result.passed ? "sınaqdan keçdin!" : "bu dəfə keçid həddinə çatmadın."}
          </p>
          {result.awarded > 0 ? (
            <p className="mt-1 text-sm font-medium text-emerald-700 dark:text-emerald-300">+{result.awarded} təcrübə xalı qazandın.</p>
          ) : result.passed ? (
            <p className="mt-1 text-sm text-muted">Bu bioqrafiya üçün xal əvvəlki tamamlanmada verilib.</p>
          ) : (
            <p className="mt-1 text-sm text-muted">Mövzuları yenidən oxu və sınağı təkrar et.</p>
          )}
          <button
            type="button"
            onClick={retry}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold hover:border-gold"
          >
            <RotateCcw size={15} aria-hidden /> Yenidən cəhd et
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={submit}
          disabled={!allAnswered}
          className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-fg transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Nəticəni yoxla
        </button>
      )}
      {!allAnswered && !result && <p className="mt-2 text-xs text-muted">Davam etmək üçün bütün suallara cavab ver.</p>}
    </section>
  );
}
