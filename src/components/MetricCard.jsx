export default function MetricCard({
  label,
  value,
  sub,
}) {
  return (
    <div className="metric-card">
      <div className="mc-label">{label}</div>

      <div className="mc-value">
        {value ?? "—"}
      </div>

      {sub && (
        <div className="mc-sub">
          {sub}
        </div>
      )}
    </div>
  );
}