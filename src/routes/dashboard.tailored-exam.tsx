import { createFileRoute } from "@tanstack/react-router";
import { BookOpenText, BarChart3, Languages, FlaskConical } from "lucide-react";
import { PageHeading } from "@/components/dashboard/PageHeading";

const modules = [
  { n: "01", icon: BookOpenText, en: "Literature Review", bn: "সাহিত্য পর্যালোচনা" },
  { n: "02", icon: BarChart3, en: "Data Integrity", bn: "উপাত্তের সততা" },
  { n: "03", icon: Languages, en: "Linguistic Logic", bn: "ভাষাতাত্ত্বিক যুক্তি" },
  { n: "04", icon: FlaskConical, en: "Hypothesis Design", bn: "অনুমান নকশা" },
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
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map(({ n, icon: Icon, en, bn }) => (
          <article
            key={n}
            className="flex h-56 flex-col rounded-2xl border border-border/70 bg-card/60 p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted text-foreground/70">
              <Icon className="h-6 w-6" />
            </div>
            <div className="mt-auto">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Module {n}</p>
              <h3 className="mt-1 font-serif text-2xl text-foreground">{en}</h3>
              <p className="font-serif text-base italic text-muted-foreground">{bn}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
