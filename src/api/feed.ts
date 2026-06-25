import { buildBatch } from "@/mocks/feed";
import type { FeedItem } from "@/types";
// import { apiFetch } from "./client"; // swap mock for real call when backend is ready

export async function fetchFeedBatch(count: number): Promise<FeedItem[]> {
  // Real: return apiFetch<FeedItem[]>("/feed", { query: { count } });
  return new Promise((resolve) => setTimeout(() => resolve(buildBatch(count)), 400));
}
