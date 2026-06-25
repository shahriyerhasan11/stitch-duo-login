type Props = {
  letter: string;
  text: string;
  selected: boolean;
  onClick: () => void;
};

export function OptionButton({ letter, text, selected, onClick }: Props) {
  return (
    <button type="button" className={`opt${selected ? " selected" : ""}`} onClick={onClick}>
      <div className="opt-letter">{letter}</div>
      <div>{text}</div>
    </button>
  );
}
