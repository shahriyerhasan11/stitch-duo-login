import { createFileRoute } from "@tanstack/react-router";
import { BookOpenText, BarChart3, Languages, FlaskConical } from "lucide-react";
import { PageHeading } from "@/components/dashboard/PageHeading";
import { WidgetCard } from "@/components/dashboard/WidgetCard";
import type { SubtopicId } from "@/lib/mcq/types";

const modules: Array<{
  subtopic: SubtopicId;
  icon: React.ComponentType<{ className?: string }>;
  en: string;
  bn: string;
}> = [
  { subtopic: "literature", icon: BookOpenText, en: "Literature Review", bn: "সাহিত্য পর্যালোচনা" },
  { subtopic: "data", icon: BarChart3, en: "Data Integrity", bn: "উপাত্তের সততা" },
  { subtopic: "linguistic", icon: Languages, en: "Linguistic Logic", bn: "ভাষাতাত্ত্বিক যুক্তি" },
  { subtopic: "hypothesis", icon: FlaskConical, en: "Hypothesis Design", bn: "অনুমান নকশা" },
];

export const Route = createFileRoute("/dashboard/tailored-exam")({
  head: () => ({ meta: [{ title: "Tailored Exam — Bangoma" }] }),
  component: TailoredExam,
});

function TailoredExam() {
  return (
    <>
      <PageHeading
        eyebrow="Academic Assessment"
        titleEn="Tailored Exam"
        titleBn="কাস্টমাইজড পরীক্ষা"
        subtitle="Made for you!"
      />
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-3">
        {modules.map(({ subtopic, icon: Icon, en, bn }) => (
          <WidgetCard
            key={subtopic}
            to="/dashboard/mcq"
            search={{ subtopic }}
            icon={<Icon className="h-7 w-7" />}
            iconBg="bg-muted"
            iconColor="text-foreground/70"
            titleEn={en}
            titleBn={bn}
          />
        ))}
      </div>
    </>
  );
}
