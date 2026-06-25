import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { TopBar } from "@/components/shared/TopBar";

export const Route = createFileRoute("/weekly-exam/")({
  head: () => ({
    meta: [{ title: "Weekly Exam — Bangoma" }],
  }),
  component: WeeklyExamHub,
});

function WeeklyExamHub() {
  const navigate = useNavigate();
  return (
    <div className="bangoma">
      <div className="app">
        <div className="screen">
          <TopBar title="Weekly Exam" subtitle="Foundation Block · Week 24" />
          <div className="hub-body">
            <button type="button" className="hub-row" onClick={() => navigate({ to: "/weekly-exam/ongoing" })}>
              <div className="hub-logo ongoing">
                <i className="ti ti-pencil" />
              </div>
              <div className="hub-text">
                <div className="hub-title">Ongoing Exam</div>
                <div className="hub-sub">30 questions · 20 minutes · closes in 2 days</div>
              </div>
              <i className="ti ti-chevron-right chev" />
            </button>
            <button type="button" className="hub-row" onClick={() => navigate({ to: "/weekly-exam/result", search: { simulate: true } })}>
              <div className="hub-logo result">
                <i className="ti ti-chart-bar" />
              </div>
              <div className="hub-text">
                <div className="hub-title">Result</div>
                <div className="hub-sub">View your past performance &amp; rank</div>
              </div>
              <i className="ti ti-chevron-right chev" />
            </button>
            <button type="button" className="hub-row" onClick={() => alert("Archive opening…")}>
              <div className="hub-logo archive">
                <i className="ti ti-archive" />
              </div>
              <div className="hub-text">
                <div className="hub-title">Archive</div>
                <div className="hub-sub">Browse all previous weekly exams</div>
              </div>
              <i className="ti ti-chevron-right chev" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
