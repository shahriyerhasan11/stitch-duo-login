import type { RawQuestion } from "@/types";
import { subjectOf } from "@/mocks/subjects";
import { ExplanationDrawer, SaveFlash } from "./ExplanationDrawer";

type Props = {
  q: RawQuestion;
  selected: number | null;
};

export function ReviewCard({ q, selected }: Props) {
  const subj = subjectOf(q.subject);
  const statusLabel =
    selected === null ? "Unanswered" : selected === q.correct ? "Correct" : "Incorrect";
  const statusColor =
    selected === null
      ? "var(--ink-faint)"
      : selected === q.correct
        ? "var(--green-deep)"
        : "var(--red-deep)";

  return (
    <div className="rq-card">
      <div className="rq-inner">
        <div className="q-head">
          <div className="q-num">{q.id}</div>
          {subj && (
            <div className="q-subject-tag" style={{ background: subj.tint, color: subj.color }}>
              {subj.name}
            </div>
          )}
          <span
            style={{
              marginLeft: "auto",
              fontSize: "10.5px",
              fontWeight: 700,
              color: statusColor,
            }}
          >
            {statusLabel}
          </span>
        </div>
        <div className="q-text">{q.text}</div>
        {q.options.map((opt, idx) => {
          let cls = "";
          let endIcon: string | null = null;
          if (idx === q.correct && selected === idx) {
            cls = "correct-picked";
            endIcon = "ti-circle-check";
          } else if (idx === selected && selected !== q.correct) {
            cls = "wrong-picked";
            endIcon = "ti-circle-x";
          } else if (idx === q.correct) {
            cls = "correct-unpicked";
            endIcon = "ti-point-filled";
          }
          return (
            <div className={`rq-opt ${cls}`} key={idx}>
              <div className="rq-opt-letter">{String.fromCharCode(65 + idx)}</div>
              <div>{opt}</div>
              {endIcon && <i className={`ti ${endIcon} rq-opt-end`} />}
            </div>
          );
        })}
      </div>
      <ExplanationDrawer>
        <div className="exp-text">{q.explanation}</div>
        <SaveFlash />
      </ExplanationDrawer>
    </div>
  );
}
