export default function TranscriptView({ segments = [], onClear }) {
  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div className="card-title" style={{ margin: 0 }}>Live Transcript ({segments.length})</div>
        {segments.length > 0 && onClear && (
          <button className="btn ghost sm" onClick={onClear}>Clear</button>
        )}
      </div>
      <div className="transcript">
        {segments.length === 0 && <p className="muted" style={{ margin: 'auto' }}>No speech captured yet.</p>}
        {segments.map((s, i) => (
          <div className="segment" key={`${s.at || i}-${i}`}>
            <div className="who">
              {s.speaker}
              {s.source === 'demo' && <span className="chip warn" style={{ marginLeft: 8 }}>simulated</span>}
              {s.source === 'live' && <span className="chip on" style={{ marginLeft: 8 }}>mic</span>}
              <span className="when">{s.at ? new Date(s.at).toLocaleTimeString() : ''}</span>
            </div>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
