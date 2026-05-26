import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export interface WidgetCardProps {
  to?: string;
  icon: ReactNode;
  iconBg?: string;
  iconColor?: string;
  titleEn: string;
  titleBn: string;
}

/**
 * Compact widget tile: a square icon panel with the bilingual title beneath.
 * Designed so a grid of six can fit on a desktop viewport without scrolling.
 */
export function WidgetCard({
  to,
  icon,
  iconBg = "bg-primary/10",
  iconColor = "text-primary",
  titleEn,
  titleBn,
}: WidgetCardProps) {
  const inner = (
    <article className="group flex h-full flex-col items-center text-center">
      <div
        className={`flex aspect-square w-full items-center justify-center rounded-2xl border border-border/70 bg-card/60 shadow-sm transition group-hover:-translate-y-0.5 group-hover:border-primary/40 group-hover:shadow-md ${iconBg}`}
      >
        <div className={`flex h-14 w-14 items-center justify-center ${iconColor}`}>{icon}</div>
      </div>
      <div className="mt-3 space-y-0.5">
        <h3 className="font-serif text-base leading-tight text-foreground">{titleEn}</h3>
        <p className="font-serif text-sm leading-tight text-muted-foreground">{titleBn}</p>
      </div>
    </article>
  );

  if (to) {
    return (
      <Link to={to} className="block h-full">
        {inner}
      </Link>
    );
  }
  return inner;
}
