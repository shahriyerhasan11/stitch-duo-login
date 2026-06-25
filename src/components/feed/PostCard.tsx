import { useState } from "react";
import type { CommunityPost } from "@/types";
import { initialsOf } from "@/mocks/feed";
import { CommentsPreview } from "./CommentsPreview";

export function PostCard({ post }: { post: CommunityPost }) {
  const [liked, setLiked] = useState(false);
  const { author: a } = post;

  return (
    <div className={`post${post.isFresh ? " fresh" : ""}`}>
      {post.isFresh && (
        <div className="fresh-tag">
          <i className="ti ti-bolt" />
          New from admin
        </div>
      )}
      <div className="post-head">
        <div className="p-avatar" style={{ background: a.color }}>
          {initialsOf(a.name)}
        </div>
        <div className="p-meta">
          <div className="p-name">
            {a.name}{" "}
            {a.admin ? (
              <span className="admin-tag">ADMIN</span>
            ) : a.tag ? (
              <span className="p-tag-small">· {a.tag}</span>
            ) : null}
          </div>
          <div className="p-time">{post.timeLabel}</div>
        </div>
        <div className="p-more">
          <i className="ti ti-dots" />
        </div>
      </div>
      <div className="p-body" dangerouslySetInnerHTML={{ __html: post.caption }} />
      {post.media && (
        <div className="p-media" style={{ background: post.media.color }}>
          <i
            className={`ti ${post.media.icon}`}
            style={{
              color:
                post.media.color === "#f0f4f8"
                  ? "#94A3B8"
                  : "rgba(217,119,87,0.6)",
            }}
          />
        </div>
      )}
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
