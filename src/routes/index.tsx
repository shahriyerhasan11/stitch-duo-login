import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { fetchFeedBatch } from "@/api/feed";
import { BottomNav } from "@/components/shared/BottomNav";
import { LoginPill } from "@/components/shared/LoginPill";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { WidgetCarousel } from "@/components/widgets/WidgetCarousel";
import { PostCard } from "@/components/feed/PostCard";
import { NewsCard } from "@/components/feed/NewsCard";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import type { FeedItem } from "@/types";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bangoma — Home" },
      { name: "description", content: "Bangoma home feed with weekly exams, flashcards, and news." },
    ],
  }),
  component: Home,
});

function Home() {
  const [items, setItems] = useState<FeedItem[]>([]);
  const [loading, setLoading] = useState(false);
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLoading(true);
    fetchFeedBatch(7).then((b) => {
      setItems(b);
      setLoading(false);
    });
  }, []);

  const loadMore = () => {
    if (loading) return;
    setLoading(true);
    fetchFeedBatch(4).then((b) => {
      setItems((prev) => [...prev, ...b]);
      setLoading(false);
    });
  };
  useInfiniteScroll(feedRef, loadMore, !loading);

  return (
    <div className="bangoma">
      <div className="app">
        <div className="top-zone">
          <div className="status-row">
            <div className="brand">
              বাংগমা <span>Bangoma</span>
            </div>
            <div className="status-actions">
              <ThemeToggle />
              <LoginPill />
            </div>
          </div>
          <WidgetCarousel />
        </div>

        <div className="feed-zone" ref={feedRef}>
          <div className="feed-heading">
            <h2>Newsfeed</h2>
            <div className="feed-filter">
              <i className="ti ti-adjustments-horizontal" /> Following
            </div>
          </div>
          <div>
            {items.map((it) =>
              it.kind === "news" ? <NewsCard key={it.id} post={it} /> : <PostCard key={it.id} post={it} />,
            )}
          </div>
          <div className="feed-loader" style={{ visibility: loading ? "visible" : "hidden" }}>
            <div className="spinner" /> Loading more posts…
          </div>
        </div>

        <BottomNav />
      </div>
    </div>
  );
}
