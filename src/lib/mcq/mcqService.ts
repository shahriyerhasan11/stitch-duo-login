import { mockQuestions, subtopics } from "./mockQuestions";
import type { MCQQuestion, SubtopicId, SubtopicMarkRow, MarksheetTier } from "./types";

/**
 * MCQ data service — currently backed by in-memory mocks.
 * Swap these for `createServerFn` calls (REST/Supabase) without changing
 * any component code.
 */
export const mcqService = {
  getSubtopics() {
    return subtopics;
  },
  getQuestions(subtopic: SubtopicId): MCQQuestion[] {
    if (subtopic === "all") return mockQuestions;
    return mockQuestions.filter((q) => q.subtopic === subtopic);
  },
};

/* ----------------------------------------------------------------------- */
/* Marksheet / percentile API                                               */
/* ----------------------------------------------------------------------- */

export interface ExamResultInput {
  /** answers keyed by question id, value = selected option index */
  answers: Record<string, number>;
  questions: MCQQuestion[];
}

/** Deterministic pseudo-random in [0,1) seeded by string. */
function seeded(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

/** Simulate the marks of `n` other examinees for a given total, then compute thresholds. */
function buildSubtopicStats(
  subId: Exclude<SubtopicId, "all">,
  total: number,
  userScore: number,
): {
  topScore: number;
  top5Threshold: number;
  top20Threshold: number;
  sampleSize: number;
} {
  if (total === 0) {
    return { topScore: 0, top5Threshold: 0, top20Threshold: 0, sampleSize: 0 };
  }
  const sampleSize = 80;
  const rand = seeded(`bangoma-${subId}-${total}`);
  const scores: number[] = [];
  for (let i = 0; i < sampleSize; i++) {
    // Centered around 60% with some spread, clipped to [0, total].
    const raw = Math.round((0.6 + (rand() - 0.5) * 0.7) * total);
    scores.push(Math.max(0, Math.min(total, raw)));
  }
  scores.sort((a, b) => b - a); // descending
  const topScore = scores[0];
  const idx5 = Math.max(0, Math.floor(sampleSize * 0.05) - 1);
  const idx20 = Math.max(0, Math.floor(sampleSize * 0.2) - 1);
  return {
    topScore: Math.max(topScore, userScore),
    top5Threshold: scores[idx5],
    top20Threshold: scores[idx20],
    sampleSize,
  };
}

/**
 * Mock REST call. Returns per-subtopic rows + the user's score and
 * percentile thresholds derived from other examinees. Replace the body
 * with a `createServerFn` / fetch later — the return shape is stable.
 */
export async function fetchMarksheet({
  answers,
  questions,
}: ExamResultInput): Promise<SubtopicMarkRow[]> {
  // Simulate network latency for realism.
  await new Promise((r) => setTimeout(r, 350));

  const grouped = new Map<Exclude<SubtopicId, "all">, MCQQuestion[]>();
  for (const q of questions) {
    const arr = grouped.get(q.subtopic) ?? [];
    arr.push(q);
    grouped.set(q.subtopic, arr);
  }

  const rows: SubtopicMarkRow[] = [];
  for (const [subId, qs] of grouped) {
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    for (const q of qs) {
      const a = answers[q.id];
      if (a === undefined) skipped++;
      else if (a === q.correctIndex) correct++;
      else wrong++;
    }
    const userScore = correct;
    const total = qs.length;
    const subMeta = subtopics.find((s) => s.id === subId)!;
    const stats = buildSubtopicStats(subId, total, userScore);
    rows.push({
      subtopic: subId,
      label: { en: subMeta.en, bn: subMeta.bn },
      correct,
      wrong,
      skipped,
      total,
      userScore,
      ...stats,
    });
  }
  return rows;
}

/** Decide which colour tier a row falls in. */
export function tierFor(row: SubtopicMarkRow): MarksheetTier {
  if (row.total === 0) return "default";
  if (row.userScore >= row.topScore) return "gold";
  if (row.userScore >= row.top5Threshold) return "green";
  if (row.userScore < row.top20Threshold) return "red";
  return "default";
}
