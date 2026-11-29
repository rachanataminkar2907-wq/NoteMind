import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, pdfUrl } from '../api/client.js';
import { useApp } from '../context/AppContext.jsx';
import { EmptyState, Loader, SectionCard } from '../components/ui.jsx';

export default function History() {
  const { notify } = useApp();
  const [lectures, setLectures] = useState([]);
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('lectures');

  useEffect(() => {
    Promise.all([api.listLectures(), api.listMeetings()])
      .then(([l, m]) => { setLectures(l); setMeetings(m); })
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [notify]);

  const removeLecture = async (id) => {
    if (!window.confirm('Delete this lecture record?')) return;
    try { await api.deleteLecture(id); } catch (e) { notify(e.message, 'error'); }
    setLectures((prev) => prev.filter((l) => l._id !== id));
    notify('Lecture deleted.', 'success');
  };

  const removeMeeting = async (id) => {
    if (!window.confirm('Delete this meeting record?')) return;
    try { await api.deleteMeeting(id); } catch (e) { notify(e.message, 'error'); }
    setMeetings((prev) => prev.filter((m) => m._id !== id));
    notify('Meeting deleted.', 'success');
  };

  if (loading) return <Loader />;

  const list = tab === 'lectures' ? lectures : meetings;

  return (
    <div className="grid" style={{ gap: 18 }}>
      <SectionCard title="Session history">
        <div className="pill-group">
          <button className={`pill ${tab === 'lectures' ? 'active' : ''}`} onClick={() => setTab('lectures')}>🎓 Lectures ({lectures.length})</button>
          <button className={`pill ${tab === 'meetings' ? 'active' : ''}`} onClick={() => setTab('meetings')}>👥 Meetings ({meetings.length})</button>
        </div>
      </SectionCard>

      <SectionCard title={tab === 'lectures' ? 'Lecture history' : 'Meeting history'}>
        {list.length === 0 ? (
          <EmptyState
            emoji="🕘"
            title={`No ${tab} yet`}
            hint="Sessions you record or create will appear here."
            action={<Link className="btn" to={tab === 'lectures' ? '/lecture' : '/meeting'}>Start now</Link>}
          />
        ) : (
          list.map((item) => {
            const isLecture = tab === 'lectures';
            const title = isLecture ? `${item.subject} — ${item.topic}` : item.title;
            return (
              <div className="list-row" key={item._id}>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600 }}>
                    {title} {item.isDemo && <span className="chip warn">demo</span>}
                  </div>
                  <div className="muted tiny">
                    {new Date(item.updatedAt).toLocaleString()} · {item.transcript?.length || 0} segments · status: {item.status}
                  </div>
                </div>
                <div className="btn-row" style={{ flexShrink: 0 }}>
                  <Link className="btn ghost sm" to={isLecture ? `/lecture?id=${item._id}` : `/meeting?id=${item._id}`}>Open</Link>
                  <a className="btn ghost sm" href={isLecture ? pdfUrl.lecture(item._id) : pdfUrl.meeting(item._id)} target="_blank" rel="noreferrer">PDF</a>
                  <button className="btn danger sm" onClick={() => (isLecture ? removeLecture(item._id) : removeMeeting(item._id))}>Delete</button>
                </div>
              </div>
            );
          })
        )}
      </SectionCard>
    </div>
  );
}
