import { useNavigate } from "@tanstack/react-router";

type Variant = "weekly" | "tailored" | "book" | "flash";

type Props = {
  variant: Variant;
  icon: string;
  name: string;
  sub: string;
  to?: string;
  onClick?: () => void;
};

const classMap: Record<Variant, string> = {
  weekly: "w-weekly",
  tailored: "w-tailored",
  book: "w-book",
  flash: "w-flash",
};

export function WidgetCard({ variant, icon, name, sub, to, onClick }: Props) {
  const navigate = useNavigate();
  return (
    <button
      type="button"
      className={`widget-card ${classMap[variant]}`}
      onClick={() => {
        if (to) navigate({ to });
        else onClick?.();
      }}
    >
      <div className="widget-icon">
        <i className={`ti ${icon}`} />
      </div>
      <div>
        <div className="widget-name">{name}</div>
        <div className="widget-sub">{sub}</div>
      </div>
      {(variant === "weekly" || variant === "tailored") && <div className="widget-decor" />}
    </button>
  );
}
