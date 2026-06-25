import { questions } from "@/mocks/questions";
import type { RawQuestion } from "@/types";
// import { apiFetch } from "./client";

export async function fetchExamQuestions(): Promise<RawQuestion[]> {
  // Real: return apiFetch<RawQuestion[]>("/exam/weekly/current");
  return Promise.resolve(questions);
}
