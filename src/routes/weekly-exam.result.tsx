import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { z } from "zod";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { fetchExamQuestions } from "@/api/exam";
import { fetchResult } from "@/api/result";
import { useExamState } from "@/hooks/useExamState";
import { TopBar } from "@/components/shared/TopBar";
import { RankBanner } from "@/components/result/RankBanner";
import { Marksheet } from "@/components/result/Marksheet";
import { TimeBreakdown } from "@/components/result/TimeBreakdown";

const schema = z.object({
  simulate: fallback(z.boolean(), false).default(false),
});

export const Route = createFileRoute("/weekly-exam/result")({
  validateSearch: zodValidator(schema),
  head: () => ({ meta: [{ title: "Result — Bangoma" }] }),
  component: ResultPage,
});

function ResultPage() {
  const navigate = useNavigate();
  const { simulate } = Route.useSearch();
  const { questions, answers, result, setQuestions, setResult } = useExamState();

  useEffect(() => {
    let cancelled = false;
    async function run() {
      let qs = questions;
      if (qs.length === 0) {
        qs = await fetchExamQuestions();
        if (cancelled) return;
        setQuestions(qs);
      }
      if (!result) {
        let a = answers;
        if (simulate || Object.keys(a).length === 0) {
          a = {};
          qs.forEach((q) => {
            const r = Math.random();
            a[q.id] = r < 0.7 ? q.correct : r < 0.9 ? (q.correct + 1) % 4 : null;
          });
        }
        const res = await fetchResult(qs, a);
        if (cancelled) return;
        setResult(res);
      }
    }
    void run();
    return () => {
      cancelled = true;
    };
  }, [questions, answers, result, simulate, setQuestions, setResult]);

  if (!result) {
    return (
      <div className="bangoma">
        <div className="app">
          <div className="screen">
            <TopBar title="Result" subtitle="Week 24 — Foundation Block" />
            <div className="feed-loader" style={{ marginTop: 30 }}>
              <div className="spinner" /> Computing your result…
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bangoma">
      <div className="app">
        <div className="screen">
          <TopBar title="Result" subtitle="Week 24 — Foundation Block" />
          <div className="result-scroll">
            <RankBanner
              participants={result.participants}
              userPosition={result.userPosition}
              totalMarks={result.totalMarks}
            />

            <div className="marks-summary">
              <div className="ms-box">
                <div className="ms-val" style={{ color: "var(--green-deep)" }}>
                  {result.totalRight}
                </div>
                <div className="ms-label">Right</div>
              </div>
              <div className="ms-box">
                <div className="ms-val" style={{ color: "var(--red-deep)" }}>
                  {result.totalWrong}
                </div>
                <div className="ms-label">Wrong</div>
              </div>
              <div className="ms-box">
                <div className="ms-val" style={{ color: "var(--ink-faint)" }}>
                  {result.totalUnanswered}
                </div>
                <div className="ms-label">Unanswered</div>
              </div>
            </div>

            <Marksheet result={result} />

            <TimeBreakdown
              correct={result.timeStats.correct}
              wrong={result.timeStats.wrong}
              unanswered={result.timeStats.unanswered}
            />

            <button
              className="view-exam-btn"
              type="button"
              onClick={() => navigate({ to: "/weekly-exam/review" })}
            >
              <i className="ti ti-file-search" /> View Exam
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
