import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export interface WidgetCardProps {
  to?: string;
  search?: Record<string, unknown>;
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
  search,
  icon,
  iconBg = "bg-primary/10",
  iconColor = "text-primary",
  titleEn,
  titleBn,
}: WidgetCardProps) {
  const inner = (
    <article className="group mx-auto flex h-full w-full max-w-[140px] flex-col items-center text-center">
      <div
        className={`flex aspect-square w-full items-center justify-center rounded-2xl border border-border/70 bg-card/60 shadow-sm transition group-hover:-translate-y-0.5 group-hover:border-primary/40 group-hover:shadow-md ${iconBg}`}
      >
        <div className={`flex h-10 w-10 items-center justify-center [&_svg]:h-5 [&_svg]:w-5 ${iconColor}`}>{icon}</div>
      </div>
      <div className="mt-2 space-y-0.5">
        <h3 className="font-serif text-sm leading-tight text-foreground">{titleEn}</h3>
        <p className="font-serif text-xs leading-tight text-muted-foreground">{titleBn}</p>
      </div>
    </article>
  );

  if (to) {
    // Cast to any to allow dynamic path strings (e.g. external/templated routes)
    // while keeping Link's runtime behavior.
    const LinkAny = Link as unknown as React.ComponentType<{
      to: string;
      search?: Record<string, unknown>;
      className?: string;
      children?: ReactNode;
    }>;
    return (
      <LinkAny to={to} search={search} className="block h-full">
        {inner}
      </LinkAny>
    );
  }
  return inner;
}
