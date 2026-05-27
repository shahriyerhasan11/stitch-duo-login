import { useEffect, useState } from "react";
import { Trophy, AlertCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { MCQQuestion, SubtopicMarkRow } from "@/lib/mcq/types";
import { fetchMarksheet, tierFor } from "@/lib/mcq/mcqService";

interface Props {
  questions: MCQQuestion[];
  answers: Record<string, number>;
  onRetry: () => void;
  onReview: () => void;
}

const tierClass: Record<string, string> = {
  gold: "bg-amber-300/30 border-l-4 border-amber-500 dark:bg-amber-400/15",
  green: "bg-emerald-400/15 border-l-4 border-emerald-500",
  red: "bg-destructive/10 border-l-4 border-destructive",
  default: "border-l-4 border-transparent",
};

export function Marksheet({ questions, answers, onRetry, onReview }: Props) {
  const { lang } = useLanguage();
  const [rows, setRows] = useState<SubtopicMarkRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setRows(null);
    setError(null);
    fetchMarksheet({ answers, questions })
      .then((r) => !cancelled && setRows(r))
      .catch((e) => !cancelled && setError(String(e?.message ?? e)));
    return () => {
      cancelled = true;
    };
  }, [answers, questions]);

  const totalCorrect = rows?.reduce((a, r) => a + r.correct, 0) ?? 0;
  const totalQ = questions.length;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-primary/40 bg-primary/5 p-8 text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-primary">
          {lang === "en" ? "Marksheet" : "নম্বরপত্র"}
        </p>
        <p className="mt-2 font-serif text-5xl text-foreground">
          {totalCorrect} / {totalQ}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {lang === "en"
            ? "Ranked against other examinees in each subtopic"
            : "প্রতিটি বিষয়ে অন্যান্য পরীক্ষার্থীদের তুলনায় অবস্থান"}
        </p>
      </div>

      {/* Legend */}
      <div className="rounded-xl border border-border/70 bg-card/60 p-4 text-xs text-muted-foreground">
        <p className="mb-2 font-medium text-foreground">
          {lang === "en" ? "How to read the colours" : "রঙ বুঝবেন যেভাবে"}
        </p>
        <ul className="grid gap-1.5 sm:grid-cols-3">
          <li className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-sm bg-amber-400" />
            {lang === "en"
              ? "Gold — highest score in this subtopic"
              : "সোনালি — এই বিষয়ে সর্বোচ্চ নম্বর"}
          </li>
          <li className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-sm bg-emerald-500" />
            {lang === "en"
              ? "Green — within the top 5% of examinees"
              : "সবুজ — শীর্ষ ৫% পরীক্ষার্থীর মধ্যে"}
          </li>
          <li className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-sm bg-destructive" />
            {lang === "en"
              ? "Red — outside the top 20% of examinees"
              : "লাল — শীর্ষ ২০% এর বাইরে"}
          </li>
        </ul>
      </div>

      {error && (
        <p className="flex items-center gap-2 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
          <AlertCircle className="h-4 w-4" /> {error}
        </p>
      )}

      {!rows && !error && (
        <p className="rounded-xl border border-border bg-card p-6 text-center text-sm text-muted-foreground">
          {lang === "en"
            ? "Loading peer comparison…"
            : "তুলনা লোড হচ্ছে…"}
        </p>
      )}

      {rows && (
        <div className="overflow-hidden rounded-2xl border border-border/70 bg-card/60">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">
                  {lang === "en" ? "Subtopic" : "বিষয়"}
                </th>
                <th className="px-3 py-3 text-center">
                  {lang === "en" ? "Score" : "নম্বর"}
                </th>
                <th className="px-3 py-3 text-center">
                  {lang === "en" ? "Top" : "সর্বোচ্চ"}
                </th>
                <th className="px-3 py-3 text-center">
                  {lang === "en" ? "Top 5%" : "শীর্ষ ৫%"}
                </th>
                <th className="px-3 py-3 text-center">
                  {lang === "en" ? "Top 20%" : "শীর্ষ ২০%"}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const tier = tierFor(r);
                return (
                  <tr key={r.subtopic} className={`${tierClass[tier]} border-t border-border/50`}>
                    <td className="px-4 py-3 font-medium text-foreground">
                      <span className="inline-flex items-center gap-2">
                        {tier === "gold" && <Trophy className="h-4 w-4 text-amber-600" />}
                        {r.label[lang]}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-center font-semibold tabular-nums">
                      {r.userScore} / {r.total}
                    </td>
                    <td className="px-3 py-3 text-center tabular-nums text-muted-foreground">
                      {r.topScore}
                    </td>
                    <td className="px-3 py-3 text-center tabular-nums text-muted-foreground">
                      ≥ {r.top5Threshold}
                    </td>
                    <td className="px-3 py-3 text-center tabular-nums text-muted-foreground">
                      ≥ {r.top20Threshold}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onReview}
          className="flex-1 rounded-xl bg-primary px-5 py-3 font-medium text-primary-foreground hover:bg-primary/90"
        >
          {lang === "en" ? "Review answers" : "উত্তর পর্যালোচনা"}
        </button>
        <button
          type="button"
          onClick={onRetry}
          className="flex-1 rounded-xl border border-border bg-card px-5 py-3 font-medium text-foreground hover:border-primary/50"
        >
          {lang === "en" ? "Retake exam" : "পুনরায় পরীক্ষা"}
        </button>
      </div>
    </div>
  );
}
