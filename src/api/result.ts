import { subjects } from "@/mocks/subjects";
import type { AnswerMap, RawQuestion, ResultPayload, SubjectStat } from "@/types";

export function computeResult(qs: RawQuestion[], answers: AnswerMap): ResultPayload {
  const subjectStats: Record<string, SubjectStat> = {};
  const timeStats = { correct: 0, wrong: 0, unanswered: 0 };
  subjects.forEach((s) => {
    subjectStats[s.key] = { right: 0, wrong: 0, unanswered: 0, marks: 0, time: 0, total: 0 };
  });

  let totalMarks = 0,
    totalRight = 0,
    totalWrong = 0,
    totalUnans = 0;

  qs.forEach((q) => {
    const st = subjectStats[q.subject];
    if (!st) return;
    st.total++;
    const sel = answers[q.id];
    if (sel === undefined || sel === null) {
      st.unanswered++;
      totalUnans++;
      timeStats.unanswered += Math.round(q.timeSpent * 0.3);
    } else if (sel === q.correct) {
      st.right++;
      st.marks += 1;
      st.time += q.timeSpent;
      timeStats.correct += q.timeSpent;
      totalRight++;
      totalMarks += 1;
    } else {
      st.wrong++;
      st.marks -= 0.5;
      st.time += q.timeSpent;
      timeStats.wrong += q.timeSpent;
      totalWrong++;
      totalMarks -= 0.5;
    }
  });

  return {
    participants: 1180 + Math.floor(Math.random() * 180),
    userPosition: 20 + Math.floor(Math.random() * 200),
    totalMarks,
    totalRight,
    totalWrong,
    totalUnanswered: totalUnans,
    subjectStats,
    timeStats,
  };
}

export async function fetchResult(qs: RawQuestion[], answers: AnswerMap): Promise<ResultPayload> {
  // Real: return apiFetch<ResultPayload>("/exam/weekly/result", { method: "POST", body: JSON.stringify({ answers }) });
  return Promise.resolve(computeResult(qs, answers));
}

export function fmtTime(sec: number) {
  const m = Math.floor(sec / 60),
    s = sec % 60;
  return `${m}m ${s.toString().padStart(2, "0")}s`;
}
