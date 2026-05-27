import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Flag } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { MCQQuestion } from "@/lib/mcq/types";
import { CountdownTimer } from "./CountdownTimer";
import { McqQuestionCard } from "./McqQuestionCard";
import { Marksheet } from "./Marksheet";

interface Props {
  questions: MCQQuestion[];
  durationSeconds: number;
}

type Phase = "exam" | "marksheet" | "review";

export function McqExamRunner({ questions, durationSeconds }: Props) {
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>("exam");
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const select = (qId: string, i: number) =>
    setAnswers((a) => (a[qId] !== undefined ? a : { ...a, [qId]: i }));

  const answeredCount = Object.keys(answers).length;
  const progress = questions.length
    ? Math.round((answeredCount / questions.length) * 100)
    : 0;

  const score = useMemo(
    () =>
      questions.reduce(
        (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
        0,
      ),
    [answers, questions],
  );

  const submit = useCallback(() => setPhase("marksheet"), []);
  const retake = () => {
    setAnswers({});
    setPhase("exam");
    navigate({ to: "/dashboard/mcq" });
  };

  if (questions.length === 0) {
    return (
      <p className="rounded-xl border border-border bg-card p-6 text-center text-muted-foreground">
        {lang === "en"
          ? "No questions available for this subtopic yet."
          : "এই বিষয়ের জন্য এখনও কোনো প্রশ্ন নেই।"}
      </p>
    );
  }

  if (phase === "marksheet") {
    return (
      <Marksheet
        questions={questions}
        answers={answers}
        onRetry={retake}
        onReview={() => setPhase("review")}
      />
    );
  }

  if (phase === "review") {
    return (
      <div className="space-y-5">
        <div className="rounded-xl border border-primary/40 bg-primary/5 px-4 py-3 text-sm text-primary">
          {lang === "en"
            ? `Review mode · score ${score} / ${questions.length} · green = your correct pick, red = wrong pick, blue = correct answer you missed.`
            : `পর্যালোচনা · নম্বর ${score} / ${questions.length} · সবুজ = সঠিক উত্তর, লাল = ভুল উত্তর, নীল = মিস করা সঠিক উত্তর।`}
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
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setPhase("marksheet")}
            className="flex-1 rounded-xl border border-border bg-card px-5 py-3 font-medium text-foreground hover:border-primary/50"
          >
            {lang === "en" ? "Back to marksheet" : "নম্বরপত্রে ফিরুন"}
          </button>
          <button
            type="button"
            onClick={retake}
            className="flex-1 rounded-xl bg-primary px-5 py-3 font-medium text-primary-foreground hover:bg-primary/90"
          >
            {lang === "en" ? "Retake exam" : "পুনরায় পরীক্ষা"}
          </button>
        </div>
      </div>
    );
  }

  // ─── Exam phase ────────────────────────────────────────────────────────
  return (
    <div className="space-y-5">
      {/* Sticky exam control bar */}
      <div className="sticky top-0 z-10 -mx-4 flex flex-col gap-3 border-b border-border/70 bg-background/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-xl sm:border sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <CountdownTimer seconds={durationSeconds} onExpire={submit} />
          <span className="text-xs font-medium text-muted-foreground">
            {lang === "en"
              ? `${answeredCount} / ${questions.length} answered`
              : `${answeredCount} / ${questions.length} উত্তর`}
          </span>
          <button
            type="button"
            onClick={submit}
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <Flag className="h-3.5 w-3.5" />
            {lang === "en" ? "Submit" : "জমা দিন"}
          </button>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {questions.map((q, i) => (
        <McqQuestionCard
          key={q.id}
          question={q}
          index={i}
          total={questions.length}
          selected={answers[q.id]}
          onSelect={(idx) => select(q.id, idx)}
        />
      ))}
    </div>
  );
}
