export type SubtopicId =
  | "all"
  | "literature"
  | "data"
  | "linguistic"
  | "hypothesis";

export interface Subtopic {
  id: SubtopicId;
  en: string;
  bn: string;
}

export interface MCQQuestion {
  id: string;
  subtopic: Exclude<SubtopicId, "all">;
  question: { en: string; bn: string };
  options: { en: string[]; bn: string[] };
  correctIndex: number;
  explanation?: { en: string; bn: string };
}

/** Per-subtopic stats returned by the (mocked) marksheet API. */
export interface SubtopicMarkRow {
  subtopic: Exclude<SubtopicId, "all">;
  label: { en: string; bn: string };
  correct: number;
  wrong: number;
  skipped: number;
  total: number;
  userScore: number;
  /** Highest score any examinee achieved in this subtopic. */
  topScore: number;
  /** Score threshold (>=) to be inside the top 5% of examinees. */
  top5Threshold: number;
  /** Score threshold (>=) to be inside the top 20% of examinees. */
  top20Threshold: number;
  /** Number of other examinees sampled. */
  sampleSize: number;
}

export type MarksheetTier = "gold" | "green" | "red" | "default";
