import { createFileRoute } from "@tanstack/react-router";
import { Pointer } from "lucide-react";
import { PageHeading } from "@/components/dashboard/PageHeading";

const cards = [
  { term: "Morphology", module: "Linguistics Module A" },
  { term: "Phonology", module: "Linguistics Module A" },
  { term: "Syntax", module: "Linguistics Module B" },
  { term: "Semantics", module: "Linguistics Module B" },
  { term: "Pragmatics", module: "Linguistics Module C" },
];

export const Route = createFileRoute("/dashboard/flash-cards")({
  head: () => ({ meta: [{ title: "Flash Cards — Bangoma" }] }),
  component: FlashCards,
});

function FlashCards() {
  return (
    <>
      <PageHeading titleEn="Flash Cards" titleBn="ফ্ল্যাশ কার্ড" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <article
            key={c.term}
            className="group relative flex h-72 flex-col items-center justify-center rounded-2xl border border-border/70 bg-card/60 p-6 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
          >
            <span className="absolute left-5 top-5 rounded-md bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Term
            </span>
            <h3 className="font-serif text-3xl text-primary">{c.term}</h3>
            <p className="mt-2 font-serif italic text-muted-foreground">{c.module}</p>
            <Pointer className="absolute bottom-5 right-5 h-5 w-5 text-muted-foreground/60" />
          </article>
        ))}
      </div>
    </>
  );
}
