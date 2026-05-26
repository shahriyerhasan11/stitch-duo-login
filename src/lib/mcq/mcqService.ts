import { mockQuestions, subtopics } from "./mockQuestions";
import type { MCQQuestion, Subtopic, SubtopicId } from "./types";

/**
 * MCQ data service — currently backed by in-memory mocks.
 * Swap these for `createServerFn` calls (REST/Supabase) without changing
 * any component code.
 */
export const mcqService = {
  getSubtopics(): Subtopic[] {
    return subtopics;
  },
  getQuestions(subtopic: SubtopicId): MCQQuestion[] {
    if (subtopic === "all") return mockQuestions;
    return mockQuestions.filter((q) => q.subtopic === subtopic);
  },
};
