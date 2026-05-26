import { createFileRoute } from "@tanstack/react-router";
import { Trophy, FilePen, BookOpen, Layers, Library } from "lucide-react";
import { WidgetCard } from "@/components/dashboard/WidgetCard";

export const Route = createFileRoute("/dashboard/")({
  head: () => ({ meta: [{ title: "Dashboard — Bangoma" }] }),
  component: DashboardHome,
});

function DashboardHome() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <WidgetCard
        to="/dashboard/weekly-competition"
        icon={<Trophy className="h-7 w-7" />}
        iconBg="bg-primary/15"
        titleEn="Weekly Competition"
        titleBn="সাপ্তাহিক প্রতিযোগিতা"
        description="Test your linguistic prowess against fellow scholars in our weekly literature challenge."
        badge={{ label: "Live Now", tone: "live" }}
        cta={
          <span className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background">
            Enter Arena →
          </span>
        }
      />
      <WidgetCard
        to="/dashboard/tailored-exam"
        icon={<FilePen className="h-7 w-7" />}
        iconBg="bg-muted"
        iconColor="text-foreground/70"
        titleEn="Tailored Exam"
        titleBn="কাস্টমাইজড পরীক্ষা"
        description="Generate personalized assessment modules focusing on your weak subjects and research areas."
        cta={
          <span className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background">
            Create Module ⊕
          </span>
        }
      />
      <WidgetCard
        to="/dashboard/dynamic-book"
        icon={<BookOpen className="h-7 w-7" />}
        iconBg="bg-primary/10"
        titleEn="Dynamic Book"
        titleBn="ডায়নামিক বই"
        description="Access an evolving library of texts that adapt complexity based on your reading progress."
        cta={
          <span className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background">
            Open Library 📖
          </span>
        }
      />
      <WidgetCard
        to="/dashboard/flash-cards"
        icon={<Layers className="h-7 w-7" />}
        iconBg="bg-primary/15"
        titleEn="Flash Cards"
        titleBn="ফ্ল্যাশ কার্ড"
        description="Master vocabulary and critical theories through spaced repetition and interactive visual cues."
        badge={{ label: "48 New Cards", tone: "muted" }}
        cta={
          <span className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background">
            Study Now ⚡
          </span>
        }
      />
      <WidgetCard
        to="/dashboard/question-bank"
        icon={<Library className="h-7 w-7" />}
        iconBg="bg-primary/15"
        titleEn="Question Bank"
        titleBn="প্রশ্ন ব্যাংক"
        description="Browse previous BCS papers and a curated topic-wise MCQ collection to sharpen your preparation."
        cta={
          <span className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background">
            Browse Bank →
          </span>
        }
      />
    </div>
  );
}
