import type { ResultPayload } from "@/types";
import { subjects } from "@/mocks/subjects";
import { fmtTime } from "@/api/result";

export function Marksheet({ result }: { result: ResultPayload }) {
  return (
    <>
      <div className="marksheet">
        <div className="ms-header">
          <div>Subject</div>
          <div>Right</div>
          <div>Wrong</div>
          <div>Unans.</div>
          <div>Marks</div>
          <div>Time</div>
        </div>
        <div>
          {subjects.map((s) => {
            const st = result.subjectStats[s.key];
            if (!st) return null;
            const allCorrect = st.total > 0 && st.right === st.total;
            const marksRatio = st.total > 0 ? st.marks / st.total : 0;
            const bottomTier = marksRatio < 0.3;
            const rowClass = allCorrect ? "gold" : bottomTier ? "red" : "";
            return (
              <div className={`ms-row ${rowClass}`} key={s.key}>
                <div className="ms-subj">
                  <i className={`ti ${s.icon}`} style={{ color: s.color }} />
                  {s.name.split(" ")[0]}
                </div>
                <div className="right">{st.right}</div>
                <div className="wrong">{st.wrong}</div>
                <div>{st.unanswered}</div>
                <div>{st.marks.toFixed(1)}</div>
                <div>{fmtTime(st.time)}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="legend">
        <div className="legend-item">
          <div className="legend-dot gold" />
          You scored full marks in this subject — perfect run.
        </div>
        <div className="legend-item">
          <div className="legend-dot red" />
          Your score here is below the top 20% among all participants.
        </div>
      </div>
    </>
  );
}
