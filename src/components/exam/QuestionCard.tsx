import type { RawQuestion } from "@/types";
import { subjectOf } from "@/mocks/subjects";
import { OptionButton } from "./OptionButton";

type Props = {
  q: RawQuestion;
  selected: number | null;
  onSelect: (idx: number) => void;
};

export function QuestionCard({ q, selected, onSelect }: Props) {
  const subj = subjectOf(q.subject);
  return (
    <div className="q-card">
      <div className="q-head">
        <div className="q-num">{q.id}</div>
        {subj && (
          <div
            className="q-subject-tag"
            style={{ background: subj.tint, color: subj.color }}
          >
            {subj.name}
          </div>
        )}
      </div>
      <div className="q-text">{q.text}</div>
      <div className="opt-list">
        {q.options.map((opt, idx) => (
          <OptionButton
            key={idx}
            letter={String.fromCharCode(65 + idx)}
            text={opt}
            selected={selected === idx}
            onClick={() => onSelect(idx)}
          />
        ))}
      </div>
    </div>
  );
}
