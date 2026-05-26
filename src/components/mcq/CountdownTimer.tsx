import { useEffect, useRef, useState } from "react";
import { Clock } from "lucide-react";

interface Props {
  seconds: number;
  onExpire?: () => void;
  running?: boolean;
}

function fmt(s: number) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m.toString().padStart(2, "0")}:${r.toString().padStart(2, "0")}`;
}

export function CountdownTimer({ seconds, onExpire, running = true }: Props) {
  const [left, setLeft] = useState(seconds);
  const fired = useRef(false);

  useEffect(() => {
    setLeft(seconds);
    fired.current = false;
  }, [seconds]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setLeft((s) => {
        if (s <= 1) {
          clearInterval(id);
          if (!fired.current) {
            fired.current = true;
            onExpire?.();
          }
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, onExpire]);

  const low = left <= 30;
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-base tabular-nums ${
        low
          ? "border-destructive/50 bg-destructive/10 text-destructive"
          : "border-border bg-card text-foreground"
      }`}
    >
      <Clock className="h-4 w-4" />
      {fmt(left)}
    </div>
  );
}
