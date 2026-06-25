import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo } from "react";
import { fetchExamQuestions } from "@/api/exam";
import { fetchResult } from "@/api/result";
import { useExamState, answeredCount } from "@/hooks/useExamState";
import { useExamTimer } from "@/hooks/useExamTimer";
import { QuestionCard } from "@/components/exam/QuestionCard";
import { TimerBar } from "@/components/exam/TimerBar";

export const Route = createFileRoute("/weekly-exam/ongoing")({
  head: () => ({ meta: [{ title: "Ongoing Exam — Bangoma" }] }),
  component: OngoingExam,
});

function OngoingExam() {
  const navigate = useNavigate();
  const { questions, answers, setQuestions, select, setResult } = useExamState();

  useEffect(() => {
    if (questions.length === 0) {
      fetchExamQuestions().then(setQuestions);
    }
  }, [questions.length, setQuestions]);

  const submit = async () => {
    const r = await fetchResult(questions, answers);
    setResult(r);
    navigate({ to: "/weekly-exam/result" });
  };

  const { text, low } = useExamTimer(20 * 60, () => {
    void submit();
  });

  const answered = answeredCount(answers);
  const total = questions.length || 30;
  const progress = useMemo(() => (total === 0 ? 0 : (answered / total) * 100), [answered, total]);

  return (
    <div className="bangoma">
      <div className="app">
        <div className="screen">
          <div className="exam-top">
            <div className="exam-top-row">
              <div className="exam-title-block">
                <div className="exam-title">Week 24 — Foundation</div>
                <div className="exam-progress-txt">
                  {answered} of {total} answered
                </div>
              </div>
              <button className="submit-btn" onClick={submit} type="button">
                Submit
              </button>
            </div>
            <TimerBar timerText={text} low={low} progressPct={progress} />
          </div>
          <div className="exam-scroll">
            {questions.map((q) => (
              <QuestionCard
                key={q.id}
                q={q}
                selected={answers[q.id] ?? null}
                onSelect={(idx) => select(q.id, idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
