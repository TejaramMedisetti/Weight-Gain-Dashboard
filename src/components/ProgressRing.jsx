export default function ProgressRing({
  pct,
}) {
  const r = 40;
  const circumference =
    2 * Math.PI * r;

  const offset =
    circumference -
    (Math.min(pct, 100) / 100) *
      circumference;

  return (
    <div className="ring-wrap">
      <svg
        width="100"
        height="100"
        viewBox="0 0 100 100"
      >
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="10"
        />

        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#2563eb"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 50 50)"
        />
      </svg>

      <div className="ring-center">
        {Math.round(pct)}%
      </div>
    </div>
  );
}