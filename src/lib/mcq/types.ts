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
}
