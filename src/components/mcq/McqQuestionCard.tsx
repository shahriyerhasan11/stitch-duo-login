import { Check } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { MCQQuestion } from "@/lib/mcq/types";

interface Props {
  question: MCQQuestion;
  index: number;
  total: number;
  selected?: number;
  onSelect: (i: number) => void;
  reveal?: boolean;
}

const letters = ["A", "B", "C", "D", "E", "F"];

export function McqQuestionCard({
  question,
  index,
  total,
  selected,
  onSelect,
  reveal = false,
}: Props) {
  const { lang } = useLanguage();
  const text = question.question[lang];
  const opts = question.options[lang];

  return (
    <article className="rounded-2xl border border-border/70 bg-card/60 p-6 shadow-sm">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
        {lang === "en"
          ? `Question ${index + 1} of ${total}`
          : `প্রশ্ন ${index + 1} / ${total}`}
      </p>
      <h2 className="mb-6 font-serif text-2xl leading-snug text-foreground">{text}</h2>

      <div className="flex flex-col gap-3">
        {opts.map((opt, i) => {
          const isSelected = selected === i;
          const isCorrect = reveal && i === question.correctIndex;
          const isWrong = reveal && isSelected && i !== question.correctIndex;
          return (
            <button
              key={i}
              type="button"
              onClick={() => !reveal && onSelect(i)}
              disabled={reveal}
              className={`flex w-full items-center gap-4 rounded-xl border px-5 py-4 text-left font-serif text-base transition ${
                isCorrect
                  ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : isWrong
                  ? "border-destructive/60 bg-destructive/10 text-destructive"
                  : isSelected
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-border bg-background hover:border-primary/50 hover:bg-muted/50"
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${
                  isSelected || isCorrect
                    ? "border-current"
                    : "border-border text-muted-foreground"
                }`}
              >
                {isCorrect ? <Check className="h-4 w-4" /> : letters[i]}
              </span>
              <span className="flex-1">{opt}</span>
            </button>
          );
        })}
      </div>
    </article>
  );
}
