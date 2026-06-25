type Props = {
  timerText: string;
  low: boolean;
  progressPct: number;
};

export function TimerBar({ timerText, low, progressPct }: Props) {
  return (
    <div className="timer-row">
      <div className={`timer-pill${low ? " low" : ""}`}>
        <i className="ti ti-clock" />
        <span>{timerText}</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progressPct}%` }} />
      </div>
    </div>
  );
}
