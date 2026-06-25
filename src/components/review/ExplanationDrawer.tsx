import { useState, type ReactNode } from "react";

export function ExplanationDrawer({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={`exp-tab${open ? " open" : ""}`} onClick={() => setOpen((v) => !v)}>
        <span>Explanation</span>
        <i className="ti ti-chevron-down chev" />
      </button>
      <div className={`exp-drawer${open ? " open" : ""}`}>
        <div className="exp-drawer-inner">{children}</div>
      </div>
    </>
  );
}

export function SaveFlash() {
  const [saved, setSaved] = useState(false);
  return (
    <button
      type="button"
      className={`save-flash${saved ? " saved" : ""}`}
      onClick={(e) => {
        e.stopPropagation();
        setSaved((v) => !v);
      }}
    >
      <i className={saved ? "ti ti-star-filled" : "ti ti-star"} />
      {saved ? "Saved to flashcards" : "Save in flashcard"}
    </button>
  );
}
