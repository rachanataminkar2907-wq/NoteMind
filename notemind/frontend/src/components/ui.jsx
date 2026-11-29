export function Loader({ label = 'Loading…' }) {
  return (
    <div className="empty">
      <span className="spinner" />
      <div style={{ marginTop: 10 }} className="muted">{label}</div>
    </div>
  );
}

export function EmptyState({ emoji = '📭', title, hint, action }) {
  return (
    <div className="empty">
      <div className="emoji">{emoji}</div>
      <h3>{title}</h3>
      {hint && <p className="muted">{hint}</p>}
      {action && <div style={{ marginTop: 14 }}>{action}</div>}
    </div>
  );
}

export function Banner({ tone = 'info', title, children }) {
  return (
    <div className={`banner ${tone}`}>
      {title && <strong>{title} </strong>}
      {children}
    </div>
  );
}

export function SectionCard({ title, children, actions }) {
  return (
    <section className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        {title && <div className="card-title">{title}</div>}
        {actions}
      </div>
      {children}
    </section>
  );
}

export function Metric({ value, label }) {
  return (
    <div className="card">
      <div className="metric">{value}</div>
      <div className="metric-label">{label}</div>
    </div>
  );
}
