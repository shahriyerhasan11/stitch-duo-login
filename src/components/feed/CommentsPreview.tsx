import type { CommentItem } from "@/types";
import { initialsOf } from "@/mocks/feed";

type Props = { items: CommentItem[]; total: number };

export function CommentsPreview({ items, total }: Props) {
  if (items.length === 0) return null;
  return (
    <div className="comments-preview">
      {items.map((c, i) => (
        <div className="comment-row" key={i}>
          <div className="c-avatar" style={{ background: c.color }}>
            {initialsOf(c.name)}
          </div>
          <div className="c-body">
            <b>{c.name}</b> {c.text}
          </div>
        </div>
      ))}
      <div className="view-comments">View all {total} comments</div>
    </div>
  );
}
