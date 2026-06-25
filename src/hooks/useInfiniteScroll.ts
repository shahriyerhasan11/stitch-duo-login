import { useEffect, useRef } from "react";

/**
 * Calls `onTrigger` when the scroll container nears the bottom.
 * Pass the scroll container ref (not window).
 */
export function useInfiniteScroll(
  ref: React.RefObject<HTMLElement | null>,
  onTrigger: () => void,
  enabled: boolean,
  thresholdPx = 200,
) {
  const cbRef = useRef(onTrigger);
  cbRef.current = onTrigger;

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    const handler = () => {
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - thresholdPx) {
        cbRef.current();
      }
    };
    el.addEventListener("scroll", handler, { passive: true });
    return () => el.removeEventListener("scroll", handler);
  }, [ref, enabled, thresholdPx]);
}
