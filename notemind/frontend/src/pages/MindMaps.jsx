import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import { useApp } from '../context/AppContext.jsx';
import { EmptyState, Loader, SectionCard } from '../components/ui.jsx';
import MindMapView from '../components/MindMapView.jsx';

export default function MindMaps() {
  const { notify } = useApp();
  const [maps, setMaps] = useState([]);
  const [active, setActive] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const list = await api.listMindMaps();
      setMaps(list);
      if (list.length) setActive(list[0]);
    } catch (err) { notify(err.message, 'error'); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    try {
      await api.deleteMindMap(id);
      setMaps((prev) => prev.filter((m) => m._id !== id));
      if (active?._id === id) setActive(null);
      notify('Mind map deleted.', 'success');
    } catch (err) { notify(err.message, 'error'); }
  };

  if (loading) return <Loader />;

  return (
    <div className="grid cols-2">
      <SectionCard title={`Mind maps (${maps.length})`}>
        {maps.length === 0 ? (
          <EmptyState
            emoji="🧠"
            title="No mind maps yet"
            hint="Generate notes for a lecture or meeting to auto-create a mind map."
            action={<Link className="btn" to="/lecture">Generate notes</Link>}
          />
        ) : (
          maps.map((m) => (
            <div className="list-row" key={m._id}>
              <button className="btn ghost sm" style={{ textAlign: 'left', flex: 1 }} onClick={() => setActive(m)}>
                {m.refType === 'meeting' ? '👥' : '🎓'} {m.title} <span className="muted tiny">({m.nodeCount} nodes)</span>
              </button>
              <button className="btn danger sm" onClick={() => remove(m._id)}>✕</button>
            </div>
          ))
        )}
      </SectionCard>

      <SectionCard title={active ? `Viewing: ${active.title}` : 'Viewer'}>
        {active ? (
          <MindMapView code={active.mermaid} />
        ) : (
          <EmptyState emoji="🗺️" title="Select a mind map" hint="Pick a mind map from the list to view it." />
        )}
      </SectionCard>
    </div>
  );
}
