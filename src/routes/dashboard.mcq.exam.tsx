import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { PageHeading } from "@/components/dashboard/PageHeading";
import { McqExamRunner } from "@/components/mcq/McqExamRunner";
import { mcqService } from "@/lib/mcq/mcqService";

const searchSchema = z.object({
  subtopic: fallback(
    z.enum(["all", "literature", "data", "linguistic", "hypothesis"]),
    "all",
  ).default("all"),
  duration: fallback(z.number().int().min(60).max(3600), 600).default(600),
});

export const Route = createFileRoute("/dashboard/mcq/exam")({
  head: () => ({ meta: [{ title: "MCQ — In Progress" }] }),
  validateSearch: zodValidator(searchSchema),
  component: McqExamPage,
});

function McqExamPage() {
  const { subtopic, duration } = Route.useSearch();
  const questions = mcqService.getQuestions(subtopic);
  const label = mcqService.getSubtopics().find((s) => s.id === subtopic);

  return (
    <>
      <PageHeading
        eyebrow="MCQ"
        titleEn={label?.en ?? "Exam"}
        titleBn={label?.bn ?? "পরীক্ষা"}
      />
      <McqExamRunner questions={questions} durationSeconds={duration} />
    </>
  );
}
