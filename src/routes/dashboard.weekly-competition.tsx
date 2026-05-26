import { createFileRoute } from "@tanstack/react-router";
import { FileQuestion, ClipboardCheck, FolderOpen, Award } from "lucide-react";
import { WidgetCard } from "@/components/dashboard/WidgetCard";
import { PageHeading } from "@/components/dashboard/PageHeading";

export const Route = createFileRoute("/dashboard/weekly-competition")({
  head: () => ({ meta: [{ title: "Weekly Competition — Bangoma" }] }),
  component: WeeklyCompetition,
});

function WeeklyCompetition() {
  return (
    <>
      <PageHeading titleEn="Weekly Competition" titleBn="সাপ্তাহিক প্রতিযোগিতা" />
      <div className="grid gap-6 sm:grid-cols-2">
        <WidgetCard
          icon={<FileQuestion className="h-7 w-7" />}
          iconBg="bg-emerald-100"
          iconColor="text-emerald-700"
          titleEn="Exam"
          titleBn="পরীক্ষা"
          description="Join the ongoing scholarship assessment."
          badge={{ label: "Live Now", tone: "live" }}
        />
        <WidgetCard
          icon={<ClipboardCheck className="h-7 w-7" />}
          iconBg="bg-sky-100"
          iconColor="text-sky-700"
          titleEn="Result"
          titleBn="ফলাফল"
          description="Check your latest performance metrics."
          badge={{ label: "Updated", tone: "info" }}
        />
        <WidgetCard
          icon={<FolderOpen className="h-7 w-7" />}
          iconBg="bg-muted"
          iconColor="text-foreground/70"
          titleEn="Archive"
          titleBn="আর্কাইভ"
          description="Browse previous competition papers."
        />
        <WidgetCard
          icon={<Award className="h-7 w-7" />}
          iconBg="bg-orange-100"
          iconColor="text-primary"
          titleEn="Leaderboard"
          titleBn="লিডারবোর্ড"
          description="View the top scholars of the week."
        />
      </div>
    </>
  );
}
