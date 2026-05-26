import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Flag } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { MCQQuestion } from "@/lib/mcq/types";
import { CountdownTimer } from "./CountdownTimer";
import { McqQuestionCard } from "./McqQuestionCard";

interface Props {
  questions: MCQQuestion[];
  durationSeconds: number;
}

export function McqExamRunner({ questions, durationSeconds }: Props) {
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const select = (i: number) =>
    setAnswers((a) => ({ ...a, [questions[idx].id]: i }));

  const score = useMemo(
    () =>
      questions.reduce(
        (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
        0,
      ),
    [answers, questions],
  );

  const handleSubmit = useCallback(() => setSubmitted(true), []);

  if (questions.length === 0) {
    return (
      <p className="rounded-xl border border-border bg-card p-6 text-center text-muted-foreground">
        {lang === "en"
          ? "No questions available for this subtopic yet."
          : "এই বিষয়ের জন্য এখনও কোনো প্রশ্ন নেই।"}
      </p>
    );
  }

  if (submitted) {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-primary/40 bg-primary/5 p-8 text-center">
          <p className="text-sm uppercase tracking-wider text-primary">
            {lang === "en" ? "Result" : "ফলাফল"}
          </p>
          <p className="mt-2 font-serif text-5xl text-foreground">
            {score} / {questions.length}
          </p>
        </div>
        {questions.map((q, i) => (
          <McqQuestionCard
            key={q.id}
            question={q}
            index={i}
            total={questions.length}
            selected={answers[q.id]}
            onSelect={() => {}}
            reveal
          />
        ))}
        <button
          type="button"
          onClick={() => navigate({ to: "/dashboard/mcq" })}
          className="w-full rounded-xl bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90"
        >
          {lang === "en" ? "Back to MCQ home" : "MCQ হোমে ফিরে যান"}
        </button>
      </div>
    );
  }

  const q = questions[idx];
  const last = idx === questions.length - 1;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <CountdownTimer seconds={durationSeconds} onExpire={handleSubmit} />
        <span className="text-sm text-muted-foreground">
          {lang === "en"
            ? `Answered ${Object.keys(answers).length} / ${questions.length}`
            : `উত্তর দেওয়া ${Object.keys(answers).length} / ${questions.length}`}
        </span>
      </div>

      <McqQuestionCard
        question={q}
        index={idx}
        total={questions.length}
        selected={answers[q.id]}
        onSelect={select}
      />

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIdx((i) => Math.max(0, i - 1))}
          disabled={idx === 0}
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition hover:border-primary/50 disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" />
          {lang === "en" ? "Previous" : "পূর্ববর্তী"}
        </button>

        {last ? (
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <Flag className="h-4 w-4" />
            {lang === "en" ? "Submit" : "জমা দিন"}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIdx((i) => Math.min(questions.length - 1, i + 1))}
            className="inline-flex items-center gap-2 rounded-xl bg-foreground px-4 py-2 text-sm font-medium text-background hover:bg-foreground/90"
          >
            {lang === "en" ? "Next" : "পরবর্তী"}
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
