import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client.js';
import { useApp } from '../context/AppContext.jsx';
import { Banner, Loader, Metric, SectionCard } from '../components/ui.jsx';

export default function Dashboard() {
  const { notify, status, refreshStatus } = useApp();
  const navigate = useNavigate();
  const [data, setData] = useState({ lectures: [], meetings: [], materials: [], maps: [] });
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState('');

  const load = async () => {
    try {
      const [lectures, meetings, materials, maps] = await Promise.all([
        api.listLectures(), api.listMeetings(), api.listMaterials(), api.listMindMaps(),
      ]);
      setData({ lectures, meetings, materials, maps });
    } catch (err) {
      notify(`Could not load dashboard: ${err.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const runDemoLecture = async () => {
    setBusy('lecture');
    try {
      const lecture = await api.demoLecture({ topic: 'Machine Learning Basics', subject: 'Computer Science' });
      notify('Sample lecture created in demo mode.', 'success');
      navigate(`/lecture?id=${lecture._id}`);
    } catch (err) { notify(err.message, 'error'); } finally { setBusy(''); }
  };

  const runDemoMeeting = async () => {
    setBusy('meeting');
    try {
      const meeting = await api.demoMeeting({ title: 'Product Launch Sync' });
      notify('Sample meeting created in demo mode.', 'success');
      navigate(`/meeting?id=${meeting._id}`);
    } catch (err) { notify(err.message, 'error'); } finally { setBusy(''); }
  };

  const addSamples = async () => {
    setBusy('materials');
    try {
      const res = await api.seedDemo();
      notify(res.seeded ? 'Sample study materials added.' : res.message, 'success');
      await refreshStatus();
      load();
    } catch (err) { notify(err.message, 'error'); } finally { setBusy(''); }
  };

  const recent = [
    ...data.lectures.map((l) => ({ kind: 'Lecture', id: l._id, title: `${l.subject} — ${l.topic}`, at: l.updatedAt })),
    ...data.meetings.map((m) => ({ kind: 'Meeting', id: m._id, title: m.title, at: m.updatedAt })),
  ].sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 6);

  if (loading) return <Loader label="Loading your workspace…" />;

  return (
    <div>
      <Banner tone="demo" title="Welcome to NoteMind 👋">
        Turn live lectures and meetings into structured notes, mind maps, and minutes.
        {!status.aiConfigured && ' The AI key is not set, so AI features run in labelled demo mode — everything stays usable.'}
      </Banner>

      <div className="grid cols-4" style={{ marginBottom: 20 }}>
        <Metric value={data.lectures.length} label="Saved lectures" />
        <Metric value={data.meetings.length} label="Saved meetings" />
        <Metric value={data.materials.length} label="Study materials" />
        <Metric value={data.maps.length} label="Mind maps" />
      </div>

      <SectionCard title="Quick start demo (no keys required)">
        <p className="muted" style={{ marginTop: 0 }}>
          These buttons create clearly-labelled sample sessions with scripted transcripts, so you can explore every feature instantly.
        </p>
        <div className="btn-row">
          <button className="btn" onClick={runDemoLecture} disabled={busy === 'lecture'}>
            {busy === 'lecture' ? 'Creating…' : '🎓 Create sample lecture'}
          </button>
          <button className="btn ghost" onClick={runDemoMeeting} disabled={busy === 'meeting'}>
            {busy === 'meeting' ? 'Creating…' : '👥 Create sample meeting'}
          </button>
          <button className="btn ghost" onClick={addSamples} disabled={busy === 'materials'}>
            {busy === 'materials' ? 'Adding…' : '📎 Add sample materials'}
          </button>
        </div>
      </SectionCard>

      <div className="grid cols-2" style={{ marginTop: 20 }}>
        <SectionCard title="Recent activity">
          {recent.length === 0 ? (
            <p className="muted">Nothing yet — create a sample lecture above to get started.</p>
          ) : (
            recent.map((item) => (
              <div className="list-row" key={`${item.kind}-${item.id}`}>
                <div>
                  <div style={{ fontWeight: 600 }}>{item.title}</div>
                  <div className="muted tiny">{item.kind} · {new Date(item.at).toLocaleString()}</div>
                </div>
                <Link className="btn ghost sm" to={item.kind === 'Meeting' ? `/meeting?id=${item.id}` : `/lecture?id=${item.id}`}>Open</Link>
              </div>
            ))
          )}
        </SectionCard>

        <SectionCard title="What you can do">
          <ul className="muted" style={{ lineHeight: 1.7, paddingLeft: 18 }}>
            <li>Record live lectures with start / pause / resume / stop.</li>
            <li>Focus the transcript on faculty or a specific person.</li>
            <li>Generate structured notes with or without documents.</li>
            <li>Auto-build Mermaid mind maps from saved notes.</li>
            <li>Ask the AI assistant about the current lecture.</li>
            <li>Create meeting minutes, decisions and action items.</li>
          </ul>
          <div className="btn-row" style={{ marginTop: 8 }}>
            <Link className="btn ghost sm" to="/assistant">Open AI Assistant</Link>
            <Link className="btn ghost sm" to="/mindmaps">View Mind Maps</Link>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
