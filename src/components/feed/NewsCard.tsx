import { useState } from "react";
import type { NewsPost } from "@/types";
import { CommentsPreview } from "./CommentsPreview";

export function NewsCard({ post }: { post: NewsPost }) {
  const [liked, setLiked] = useState(false);
  const { outlet: o } = post;
  return (
    <div className={`post${post.isBreaking ? " breaking" : ""}`}>
      {post.isBreaking && (
        <div className="fresh-tag breaking-tag">
          <i className="ti ti-alert-triangle" />
          Recent
        </div>
      )}
      <div className="outlet-row">
        <div className="outlet-logo" style={{ background: o.color }}>
          <i className={`ti ${o.icon}`} />
        </div>
        <div className="outlet-meta">
          <div className="outlet-name">
            {o.name} {post.isBreaking && <span className="news-tag">Recent</span>}
          </div>
          <div className="outlet-domain">
            {o.domain} · {post.timeLabel}
          </div>
        </div>
        <div className="p-more">
          <i className="ti ti-dots" />
        </div>
      </div>
      <div className="link-preview" onClick={() => alert(`Opening article on ${o.domain}…`)}>
        <div className="link-thumb" style={{ background: `${o.color}1A` }}>
          <i className="ti ti-photo" style={{ color: o.color }} />
        </div>
        <div className="link-info">
          <div className="link-title">{post.headline}</div>
          <div className="link-url">
            <i className="ti ti-link" />
            {o.domain}
          </div>
        </div>
      </div>
      <div className="p-body" style={{ paddingTop: 0 }}>
        {post.blurb}
      </div>
      <div className="p-stats">
        <span>
          {post.likes} reactions · {post.comments} comments
        </span>
        <span className="views">
          <i className="ti ti-eye" />
          {post.views.toLocaleString()}
        </span>
      </div>
      <div className="p-actions">
        <button
          type="button"
          className={`p-action${liked ? " liked" : ""}`}
          onClick={() => setLiked((v) => !v)}
        >
          <i className={liked ? "ti ti-heart-filled" : "ti ti-heart"} />
        </button>
        <button type="button" className="p-action" onClick={() => alert("Opening comments…")}>
          <i className="ti ti-message-circle" />
        </button>
        <button type="button" className="p-action" onClick={() => alert("Share sheet opening…")}>
          <i className="ti ti-send-2" />
        </button>
      </div>
      <CommentsPreview items={post.commentPreview} total={post.totalComments} />
    </div>
  );
}
