import { fmtTime } from "@/api/result";

type Props = { correct: number; wrong: number; unanswered: number };

export function TimeBreakdown({ correct, wrong, unanswered }: Props) {
  const total = correct + wrong + unanswered || 1;
  const pct = (v: number) => `${(v / total) * 100}%`;
  return (
    <div className="time-breakdown">
      <div className="tb-title">Time Spent Breakdown</div>
      <div className="tb-row">
        <div className="tb-dot c" />
        <div className="tb-label">Right answers</div>
        <div className="tb-track">
          <div className="tb-fill c" style={{ width: pct(correct) }} />
        </div>
        <div className="tb-time">{fmtTime(correct)}</div>
      </div>
      <div className="tb-row">
        <div className="tb-dot w" />
        <div className="tb-label">Wrong answers</div>
        <div className="tb-track">
          <div className="tb-fill w" style={{ width: pct(wrong) }} />
        </div>
        <div className="tb-time">{fmtTime(wrong)}</div>
      </div>
      <div className="tb-row">
        <div className="tb-dot u" />
        <div className="tb-label">Unanswered</div>
        <div className="tb-track">
          <div className="tb-fill u" style={{ width: pct(unanswered) }} />
        </div>
        <div className="tb-time">{fmtTime(unanswered)}</div>
      </div>
    </div>
  );
}
