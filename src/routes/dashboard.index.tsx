import { createFileRoute } from "@tanstack/react-router";
import { Trophy, FilePen, BookOpen, Layers, Library } from "lucide-react";
import { WidgetCard, type WidgetCardProps } from "@/components/dashboard/WidgetCard";

export const Route = createFileRoute("/dashboard/")({
  head: () => ({ meta: [{ title: "Dashboard — Bangoma" }] }),
  component: DashboardHome,
});

const widgets: WidgetCardProps[] = [
  {
    to: "/dashboard/weekly-competition",
    icon: <Trophy className="h-7 w-7" />,
    iconBg: "bg-primary/15",
    titleEn: "Weekly Competition",
    titleBn: "সাপ্তাহিক প্রতিযোগিতা",
  },
  {
    to: "/dashboard/tailored-exam",
    icon: <FilePen className="h-7 w-7" />,
    iconBg: "bg-muted",
    iconColor: "text-foreground/70",
    titleEn: "Tailored Exam",
    titleBn: "কাস্টমাইজড পরীক্ষা",
  },
  {
    to: "/dashboard/dynamic-book",
    icon: <BookOpen className="h-7 w-7" />,
    iconBg: "bg-primary/10",
    titleEn: "Dynamic Book",
    titleBn: "ডায়নামিক বই",
  },
  {
    to: "/dashboard/flash-cards",
    icon: <Layers className="h-7 w-7" />,
    iconBg: "bg-primary/15",
    titleEn: "Flash Cards",
    titleBn: "ফ্ল্যাশ কার্ড",
  },
  {
    to: "/dashboard/question-bank",
    icon: <Library className="h-7 w-7" />,
    iconBg: "bg-primary/15",
    titleEn: "Question Bank",
    titleBn: "প্রশ্ন ব্যাংক",
  },
];

function DashboardHome() {
  return (
    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-3">
      {widgets.map((w) => (
        <WidgetCard key={w.titleEn} {...w} />
      ))}
    </div>
  );
}
