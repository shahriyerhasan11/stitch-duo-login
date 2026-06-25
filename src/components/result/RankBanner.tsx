type Props = {
  participants: number;
  userPosition: number;
  totalMarks: number;
};

export function RankBanner({ participants, userPosition, totalMarks }: Props) {
  return (
    <div className="rank-banner">
      <div className="rank-block">
        <div className="rank-label">Participants</div>
        <div className="rank-value">{participants.toLocaleString()}</div>
      </div>
      <div className="rank-divider" />
      <div className="rank-block">
        <div className="rank-label">Your Position</div>
        <div className="rank-value">#{userPosition}</div>
      </div>
      <div className="rank-divider" />
      <div className="rank-block">
        <div className="rank-label">Total Marks</div>
        <div className="rank-value">{totalMarks.toFixed(1)}</div>
      </div>
    </div>
  );
}
