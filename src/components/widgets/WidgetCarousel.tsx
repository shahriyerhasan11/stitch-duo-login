import { useEffect, useRef, useState } from "react";
import { WidgetCard } from "./WidgetCard";

export function WidgetCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handler = () => {
      const idx = Math.round(el.scrollLeft / (el.scrollWidth / 4));
      setActive(Math.min(idx, 3));
    };
    el.addEventListener("scroll", handler, { passive: true });
    return () => el.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <div className="widget-scroll" ref={ref}>
        <WidgetCard
          variant="weekly"
          icon="ti-calendar-event"
          name="Weekly Exam"
          sub="New set every Friday"
          to="/weekly-exam"
        />
        <WidgetCard
          variant="tailored"
          icon="ti-target-arrow"
          name="Tailored Exam"
          sub="Built from your weak spots"
          onClick={() => alert("Tailored Exam opening…")}
        />
        <WidgetCard
          variant="book"
          icon="ti-book-2"
          name="Dynamic Book"
          sub="Notes that adapt to you"
          onClick={() => alert("Dynamic Book opening…")}
        />
        <WidgetCard
          variant="flash"
          icon="ti-cards"
          name="Flashcards"
          sub="Quick daily recall"
          onClick={() => alert("Flashcards opening…")}
        />
      </div>
      <div className="scroll-dots">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={i === active ? "active" : undefined} />
        ))}
      </div>
    </>
  );
}
