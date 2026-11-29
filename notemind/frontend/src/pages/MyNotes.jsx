import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, pdfUrl } from '../api/client.js';
import { useApp } from '../context/AppContext.jsx';
import { EmptyState, Loader, SectionCard } from '../components/ui.jsx';

export default function MyNotes() {
  const { notify } = useApp();
  const [lectures, setLectures] = useState([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async (query = '') => {
    setLoading(true);
    try { setLectures(await api.listLectures(query)); }
    catch (err) { notify(err.message, 'error'); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!window.confirm('Delete this note permanently?')) return;
    try {
      await api.deleteLecture(id);
      setLectures((prev) => prev.filter((l) => l._id !== id));
      notify('Note deleted.', 'success');
    } catch (err) { notify(err.message, 'error'); }
  };

  const copy = async (notes) => {
    try {
      await navigator.clipboard.writeText(notes?.summary || JSON.stringify(notes, null, 2));
      notify('Notes copied.', 'success');
    } catch { notify('Clipboard not available in this browser.', 'warn'); }
  };

  return (
    <div className="grid" style={{ gap: 18 }}>
      <SectionCard title="Search notes">
        <div style={{ display: 'flex', gap: 10 }}>
          <input
            value={q}
            placeholder="Search by subject, topic or description…"
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && load(q)}
          />
          <button className="btn" onClick={() => load(q)}>Search</button>
          <button className="btn ghost" onClick={() => { setQ(''); load(''); }}>Reset</button>
        </div>
      </SectionCard>

      <SectionCard title={`Saved lecture notes (${lectures.length})`}>
        {loading ? <Loader /> : lectures.length === 0 ? (
          <EmptyState
            emoji="🗒️"
            title="No notes found"
            hint="Create a lecture, generate notes, and they will appear here."
            action={<Link className="btn" to="/lecture">Go to Live Lecture</Link>}
          />
        ) : (
          lectures.map((l) => (
            <div className="list-row" key={l._id}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 600 }}>{l.subject} — {l.topic}</div>
                <div className="muted tiny">
                  {new Date(l.updatedAt).toLocaleString()} · {l.transcript?.length || 0} segments · {l.notes?.headings?.length || 0} headings
                </div>
                {l.notes?.summary && <div className="muted tiny" style={{ marginTop: 4 }}>{l.notes.summary.slice(0, 140)}…</div>}
              </div>
              <div className="btn-row" style={{ flexShrink: 0 }}>
                <Link className="btn ghost sm" to={`/lecture?id=${l._id}`}>Open</Link>
                <button className="btn ghost sm" onClick={() => copy(l.notes)}>Copy</button>
                <a className="btn ghost sm" href={pdfUrl.lecture(l._id)} target="_blank" rel="noreferrer">PDF</a>
                <button className="btn danger sm" onClick={() => remove(l._id)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </SectionCard>
    </div>
  );
}
