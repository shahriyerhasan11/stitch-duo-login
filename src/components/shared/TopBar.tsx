import { useRouter } from "@tanstack/react-router";

type Props = {
  title: string;
  subtitle?: string;
};

export function TopBar({ title, subtitle }: Props) {
  const router = useRouter();
  return (
    <div className="topbar">
      <button type="button" className="back-btn" onClick={() => router.history.back()} aria-label="Back">
        <i className="ti ti-arrow-left" />
      </button>
      <div style={{ flex: 1 }}>
        <div className="topbar-title">{title}</div>
        {subtitle ? <div className="topbar-sub">{subtitle}</div> : null}
      </div>
    </div>
  );
}
