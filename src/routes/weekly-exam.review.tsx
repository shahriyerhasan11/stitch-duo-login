import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { fetchExamQuestions } from "@/api/exam";
import { useExamState } from "@/hooks/useExamState";
import { subjects } from "@/mocks/subjects";
import { TopBar } from "@/components/shared/TopBar";
import { ReviewCard } from "@/components/review/ReviewCard";

type AnswerFilter = "all" | "right" | "wrong" | "unanswered";

export const Route = createFileRoute("/weekly-exam/review")({
  head: () => ({ meta: [{ title: "Review — Bangoma" }] }),
  component: Review,
});

function Review() {
  const { questions, answers, setQuestions } = useExamState();
  const [answerFilter, setAnswerFilter] = useState<AnswerFilter>("all");
  const [subjectFilter, setSubjectFilter] = useState<string>("all");

  useEffect(() => {
    if (questions.length === 0) fetchExamQuestions().then(setQuestions);
  }, [questions.length, setQuestions]);

  const list = questions.filter((q) => {
    const sel = answers[q.id] ?? null;
    if (answerFilter === "right" && sel !== q.correct) return false;
    if (answerFilter === "wrong" && (sel === null || sel === q.correct)) return false;
    if (answerFilter === "unanswered" && sel !== null) return false;
    if (subjectFilter !== "all" && q.subject !== subjectFilter) return false;
    return true;
  });

  return (
    <div className="bangoma">
      <div className="app">
        <div className="screen">
          <TopBar title="Review" subtitle="Week 24 — Foundation Block" />
          <div className="review-filters">
            <div className="filter-group">
              {(["all", "right", "wrong", "unanswered"] as AnswerFilter[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  className={`filter-pill${answerFilter === f ? " active" : ""}`}
                  onClick={() => setAnswerFilter(f)}
                >
                  {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <div className="subject-scroll">
              <button
                type="button"
                className={`subject-pill${subjectFilter === "all" ? " active" : ""}`}
                onClick={() => setSubjectFilter("all")}
              >
                All
              </button>
              {subjects.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  className={`subject-pill${subjectFilter === s.key ? " active" : ""}`}
                  onClick={() => setSubjectFilter(s.key)}
                >
                  {s.name.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>
          <div className="review-scroll">
            {list.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "40px 20px",
                  color: "var(--ink-faint)",
                  fontSize: 13,
                }}
              >
                No questions match this filter.
              </div>
            ) : (
              list.map((q) => <ReviewCard key={q.id} q={q} selected={answers[q.id] ?? null} />)
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
