import { createFileRoute } from "@tanstack/react-router";
import { ScrollText, ListChecks } from "lucide-react";
import { WidgetCard } from "@/components/dashboard/WidgetCard";
import { PageHeading } from "@/components/dashboard/PageHeading";

export const Route = createFileRoute("/dashboard/question-bank")({
  head: () => ({ meta: [{ title: "Question Bank — Bangoma" }] }),
  component: QuestionBank,
});

function QuestionBank() {
  return (
    <>
      <PageHeading
        eyebrow="Practice Repository"
        titleEn="Question Bank"
        titleBn="প্রশ্ন ব্যাংক"
        subtitle="Curated archives to sharpen your competitive preparation."
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <WidgetCard
          icon={<ScrollText className="h-7 w-7" />}
          iconBg="bg-primary/15"
          titleEn="Previous BCS Questions"
          titleBn="পূর্ববর্তী বিসিএস প্রশ্ন"
          description="Browse the full archive of past Bangladesh Civil Service preliminary and written papers."
          badge={{ label: "Archive", tone: "muted" }}
          cta={
            <span className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background">
              Open Archive →
            </span>
          }
        />
        <WidgetCard
          icon={<ListChecks className="h-7 w-7" />}
          iconBg="bg-emerald-100"
          iconColor="text-emerald-700"
          titleEn="Topic-wise MCQ"
          titleBn="বিষয়ভিত্তিক MCQ"
          description="Practice multiple-choice questions sorted by subject, topic and difficulty level."
          badge={{ label: "Updated", tone: "info" }}
          cta={
            <span className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background">
              Start Practice ⚡
            </span>
          }
        />
      </div>
    </>
  );
}
