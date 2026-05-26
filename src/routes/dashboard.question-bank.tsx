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
      <PageHeading titleEn="Question Bank" titleBn="প্রশ্ন ব্যাংক" />
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-3">
        <WidgetCard
          icon={<ScrollText className="h-7 w-7" />}
          iconBg="bg-primary/15"
          titleEn="Previous BCS Questions"
          titleBn="পূর্ববর্তী বিসিএস প্রশ্ন"
        />
        <WidgetCard
          icon={<ListChecks className="h-7 w-7" />}
          iconBg="bg-emerald-100"
          iconColor="text-emerald-700"
          titleEn="Topic-wise MCQ"
          titleBn="বিষয়ভিত্তিক MCQ"
        />
      </div>
    </>
  );
}
