import { create } from "zustand";
import type { AnswerMap, RawQuestion, ResultPayload } from "@/types";

type ExamState = {
  questions: RawQuestion[];
  answers: AnswerMap;
  result: ResultPayload | null;
  setQuestions: (qs: RawQuestion[]) => void;
  select: (qid: number, idx: number) => void;
  setResult: (r: ResultPayload | null) => void;
  reset: () => void;
};

export const useExamState = create<ExamState>((set) => ({
  questions: [],
  answers: {},
  result: null,
  setQuestions: (qs) => set({ questions: qs, answers: {}, result: null }),
  select: (qid, idx) =>
    set((s) => ({ answers: { ...s.answers, [qid]: idx } })),
  setResult: (r) => set({ result: r }),
  reset: () => set({ answers: {}, result: null }),
}));

export function answeredCount(answers: AnswerMap) {
  return Object.values(answers).filter((v) => v !== null && v !== undefined).length;
}
