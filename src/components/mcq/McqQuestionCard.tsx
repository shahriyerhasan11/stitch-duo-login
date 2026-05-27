import { useState } from "react";
import { Check, X, Info } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { MCQQuestion } from "@/lib/mcq/types";

interface Props {
  question: MCQQuestion;
  index: number;
  total: number;
  selected?: number;
  onSelect: (i: number) => void;
  /** Lock options + show correctness colouring. */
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
  const [expanded, setExpanded] = useState(false);
  const text = question.question[lang];
  const opts = question.options[lang];
  const correct = question.correctIndex;

  return (
    <article className="overflow-hidden rounded-2xl border border-border/70 bg-card/60 shadow-sm">
      <header className="flex items-start gap-3 border-b border-border/60 px-5 py-4">
        <span className="rounded-md bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">
          Q{index + 1}
        </span>
        <h3 className="flex-1 font-serif text-base leading-relaxed text-foreground">
          {text}
        </h3>
        <span className="hidden text-[10px] uppercase tracking-wider text-muted-foreground sm:inline">
          {index + 1} / {total}
        </span>
      </header>

      <div className="flex flex-col gap-2 px-5 py-4">
        {opts.map((opt, i) => {
          const isSelected = selected === i;
          const isCorrect = reveal && i === correct;
          const isWrongPick = reveal && isSelected && i !== correct;
          const isMissedAnswer = reveal && i === correct && selected !== correct;

          let cls =
            "border-border bg-background hover:border-primary/50 hover:bg-muted/40";
          if (reveal) {
            if (isCorrect && isSelected)
              cls = "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300";
            else if (isWrongPick)
              cls = "border-destructive bg-destructive/10 text-destructive";
            else if (isMissedAnswer)
              cls = "border-sky-500 bg-sky-500/10 text-sky-700 dark:text-sky-300";
            else cls = "border-border bg-background opacity-80";
          } else if (isSelected) {
            cls = "border-primary bg-primary/10 text-foreground";
          }

          return (
            <button
              key={i}
              type="button"
              onClick={() => !reveal && onSelect(i)}
              disabled={reveal}
              className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left font-serif text-sm transition ${cls}`}
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current text-xs font-semibold">
                {isCorrect ? (
                  <Check className="h-3.5 w-3.5" />
                ) : isWrongPick ? (
                  <X className="h-3.5 w-3.5" />
                ) : (
                  letters[i]
                )}
              </span>
              <span className="flex-1">{opt}</span>
            </button>
          );
        })}
      </div>

      {reveal && question.explanation && (
        <div className="border-t border-border/60 px-5 py-3">
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="inline-flex items-center gap-1.5 rounded-md border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary hover:bg-primary/20"
          >
            <Info className="h-3.5 w-3.5" />
            {lang === "en" ? "Explanation" : "ব্যাখ্যা"}
          </button>
          {expanded && (
            <p className="mt-3 rounded-lg border border-border/60 bg-background p-3 font-serif text-sm leading-relaxed text-foreground">
              {question.explanation[lang]}
            </p>
          )}
        </div>
      )}
    </article>
  );
}
