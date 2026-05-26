import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { Play } from "lucide-react";
import { PageHeading } from "@/components/dashboard/PageHeading";
import { SubtopicDropdown } from "@/components/mcq/SubtopicDropdown";
import { CountdownTimer } from "@/components/mcq/CountdownTimer";
import { mcqService } from "@/lib/mcq/mcqService";
import type { SubtopicId } from "@/lib/mcq/types";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const searchSchema = z.object({
  subtopic: fallback(
    z.enum(["all", "literature", "data", "linguistic", "hypothesis"]),
    "all",
  ).default("all"),
  duration: fallback(z.number().int().min(60).max(3600), 600).default(600),
});

export const Route = createFileRoute("/dashboard/mcq")({
  head: () => ({ meta: [{ title: "MCQ Exam — Bangoma" }] }),
  validateSearch: zodValidator(searchSchema),
  component: McqHome,
});

function McqHome() {
  const { subtopic, duration } = Route.useSearch();
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const [selected, setSelected] = useState<SubtopicId>(subtopic);
  const subtopics = mcqService.getSubtopics();
  const count = mcqService.getQuestions(selected).length;

  const start = () => {
    navigate({
      to: "/dashboard/mcq/exam",
      search: { subtopic: selected, duration },
    });
  };

  return (
    <>
      <PageHeading
        eyebrow={lang === "en" ? "Practice Test" : "অনুশীলন পরীক্ষা"}
        titleEn="MCQ Exam"
        titleBn="এমসিকিউ পরীক্ষা"
        subtitle={
          lang === "en"
            ? "Pick a subtopic and start your timed exam. Use the EN / বাং toggle in the header to change the question language."
            : "একটি বিষয় নির্বাচন করুন এবং সময়সীমাবদ্ধ পরীক্ষা শুরু করুন। প্রশ্নের ভাষা পরিবর্তনের জন্য হেডারের EN / বাং টগল ব্যবহার করুন।"
        }
      />

      <div className="space-y-6 rounded-2xl border border-border/70 bg-card/60 p-8 shadow-sm">
        <div>
          <label className="mb-2 block font-serif text-sm text-muted-foreground">
            {lang === "en" ? "Subtopic" : "বিষয়"}
          </label>
          <SubtopicDropdown
            value={selected}
            onChange={setSelected}
            subtopics={subtopics}
          />
          <p className="mt-2 text-sm text-muted-foreground">
            {lang === "en"
              ? `${count} question${count === 1 ? "" : "s"} available`
              : `${count} টি প্রশ্ন উপলব্ধ`}
          </p>
        </div>

        <div>
          <label className="mb-2 block font-serif text-sm text-muted-foreground">
            {lang === "en" ? "Total time" : "মোট সময়"}
          </label>
          <CountdownTimer seconds={duration} running={false} />
        </div>

        <button
          type="button"
          onClick={start}
          disabled={count === 0}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50 sm:w-auto"
        >
          <Play className="h-4 w-4" />
          {lang === "en" ? "Start Exam" : "পরীক্ষা শুরু করুন"}
        </button>
      </div>
    </>
  );
}
