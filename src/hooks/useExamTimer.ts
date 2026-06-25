import { useEffect, useRef, useState } from "react";

export function useExamTimer(totalSeconds: number, onExpire: () => void) {
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const expiredRef = useRef(false);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          if (!expiredRef.current) {
            expiredRef.current = true;
            queueMicrotask(() => onExpireRef.current());
          }
          clearInterval(id);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const m = Math.floor(secondsLeft / 60)
    .toString()
    .padStart(2, "0");
  const s = (secondsLeft % 60).toString().padStart(2, "0");
  return { secondsLeft, text: `${m}:${s}`, low: secondsLeft <= 120 };
}
