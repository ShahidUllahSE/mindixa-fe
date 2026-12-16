const items = [
  "Live scores",
  "Ball-by-ball",
  "Stats",
  "Schedule",
  "Series",
  "No betting noise",
];

export default function Ticker() {
  const repeated = [...items, ...items];
  return (
    <div className="tick" aria-hidden="true">
      <div>
        {repeated.map((text, i) => (
          <span key={i}>{text}</span>
        ))}
      </div>
    </div>
  );
}