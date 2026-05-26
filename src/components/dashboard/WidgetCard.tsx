import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export interface WidgetCardProps {
  to?: string;
  icon: ReactNode;
  iconBg?: string;
  iconColor?: string;
  titleEn: string;
  titleBn: string;
  description?: string;
  badge?: { label: string; tone?: "live" | "info" | "muted" };
  cta?: ReactNode;
}

const badgeTones: Record<string, string> = {
  live: "bg-emerald-100 text-emerald-700",
  info: "bg-sky-100 text-sky-700",
  muted: "bg-muted text-muted-foreground",
};

export function WidgetCard({
  to,
  icon,
  iconBg = "bg-primary/10",
  iconColor = "text-primary",
  titleEn,
  titleBn,
  description,
  badge,
  cta,
}: WidgetCardProps) {
  const inner = (
    <article className="group relative flex h-full flex-col rounded-2xl border border-border/70 bg-card/60 p-7 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
      <div className="mb-6 flex items-start justify-between">
        <div className={`flex h-14 w-14 items-center justify-center rounded-lg ${iconBg} ${iconColor}`}>
          {icon}
        </div>
        {badge && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${
              badgeTones[badge.tone ?? "muted"]
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {badge.label}
          </span>
        )}
      </div>
      <h3 className="font-serif text-2xl text-foreground">{titleEn}</h3>
      <p className="font-serif text-lg text-muted-foreground">{titleBn}</p>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
      )}
      {cta && <div className="mt-6">{cta}</div>}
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
