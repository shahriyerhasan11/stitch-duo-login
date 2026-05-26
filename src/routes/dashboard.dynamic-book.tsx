import { createFileRoute } from "@tanstack/react-router";
import { Search, Settings, Bookmark } from "lucide-react";

export const Route = createFileRoute("/dashboard/dynamic-book")({
  head: () => ({ meta: [{ title: "Dynamic Book — Bangoma" }] }),
  component: DynamicBook,
});

const chapters = ["01. Prologue", "02. Methodology", "03. Primary Research", "04. Synthesis", "05. Conclusion"];
const topics = ["Intro to Bangoma", "Historical Context", "Linguistic Evolution", "Digital Adaptation"];

function DynamicBook() {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <h1 className="font-serif text-4xl text-primary">
          Dynamic Book <span className="text-muted-foreground">/ ডায়নামিক বই</span>
        </h1>
        <div className="flex items-center gap-3">
          <button className="text-muted-foreground hover:text-foreground"><Search className="h-5 w-5" /></button>
          <button className="text-muted-foreground hover:text-foreground"><Settings className="h-5 w-5" /></button>
          <button className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2 text-sm text-background">
            <Bookmark className="h-4 w-4" /> Save Progress
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-muted/40 px-5 py-3 text-sm">
        <div className="flex flex-wrap items-center gap-6">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">Chapters / অধ্যায়</span>
          {chapters.map((c, i) => (
            <button key={c} className={`whitespace-nowrap ${i === 0 ? "border-b-2 border-primary pb-0.5 text-primary" : "text-muted-foreground hover:text-foreground"}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-5 text-sm">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">Topics / উপ-বিষয়</span>
          {topics.map((tp, i) => (
            <button key={tp} className={`rounded-full px-3 py-1 ${i === 0 ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"}`}>
              {tp}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="space-y-5">
          <div className="rounded-xl border border-border bg-card/60 p-5 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Reader Metadata</p>
            <dl className="mt-3 space-y-3">
              <div>
                <dt className="text-xs uppercase text-muted-foreground">Current Page</dt>
                <dd className="font-medium">14 / 320</dd>
              </div>
              <div>
                <dt className="text-xs uppercase text-muted-foreground">Reading Speed</dt>
                <dd className="font-medium">240 wpm</dd>
              </div>
              <div>
                <dt className="text-xs uppercase text-muted-foreground">Notes</dt>
                <dd className="italic text-muted-foreground">Important discussion on phonetics in Chapter 1.2.</dd>
              </div>
            </dl>
          </div>
        </aside>

        <article className="rounded-xl border border-border bg-card p-8 shadow-sm">
          <h2 className="font-serif text-3xl text-foreground">The Linguistic Architecture of Bangoma</h2>
          <p className="mt-5 text-foreground/90">
            <span className="float-left mr-2 font-serif text-5xl leading-none text-primary">I</span>
            n the landscape of modern digital humanities, the Bangoma project represents a significant shift towards localized semantic understanding. It is not merely a tool for translation but a cognitive bridge between historical Bengali scripts and modern computational linguistics.
          </p>
          <p className="mt-4 text-foreground/80">
            বাঙ্গমা প্রকল্পের ভাষাগত স্থাপত্য আধুনিক ডিজিটাল মানববিদ্যার ক্ষেত্রে একটি উল্লেখযোগ্য পরিবর্তন নির্দেশ করে।
          </p>
          <blockquote className="my-6 border-l-4 border-primary/40 bg-muted/40 p-4 italic text-muted-foreground">
            "The written word is a vessel for thought, but the digital interface is the ocean it sails upon."
          </blockquote>
          <p className="text-foreground/90">
            As we delve deeper into the <strong>Prologue</strong>, we identify three core pillars of this architecture. First, the preservation of glyph integrity. Second, the contextual mapping of semantic nodes. Third, the dynamic rendering of fluid content across divergent screen scales.
          </p>
          <div className="mt-8 flex items-center justify-between border-t border-border pt-5 text-sm">
            <button className="text-muted-foreground hover:text-foreground">‹ Previous Chapter</button>
            <button className="text-primary hover:underline">Next Chapter ›</button>
          </div>
        </article>
      </div>
    </div>
  );
}
