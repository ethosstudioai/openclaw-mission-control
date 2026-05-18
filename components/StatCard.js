export function StatCard({ label, value, hint }) {
  return (
    <div className="hero statcard">
      <div className="muted">{label}</div>
      <div className="big" style={{ marginTop: 8 }}>{value}</div>
      <div className="muted" style={{ marginTop: 4 }}>{hint}</div>
    </div>
  );
}
