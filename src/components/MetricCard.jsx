// MetricCard provides one consistent summary tile for dashboard values.
export function MetricCard({ label, value, note, icon, tone = "blue" }) {
  return (
    <article className="metric-card">
      <div className="metric-top">
        <span className="metric-label">{label}</span>
        <span className={`metric-icon icon-${tone}`} aria-hidden="true">{icon}</span>
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-foot"><span className="foot-muted">{note}</span></div>
    </article>
  );
}
