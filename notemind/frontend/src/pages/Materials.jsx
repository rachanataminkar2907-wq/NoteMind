import { useEffect, useState } from 'react';
import { api } from '../api/client.js';
import { useApp } from '../context/AppContext.jsx';
import { EmptyState, Loader, SectionCard } from '../components/ui.jsx';

export default function Materials() {
  const { notify } = useApp();
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [meta, setMeta] = useState({ title: '', subject: '' });

  const load = async () => {
    try { setMaterials(await api.listMaterials()); }
    catch (err) { notify(err.message, 'error'); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const upload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('title', meta.title || file.name);
      formData.append('subject', meta.subject);
      const material = await api.uploadMaterial(formData);
      setMaterials((prev) => [material, ...prev]);
      notify(
        material.extractionNote ? `Uploaded. ${material.extractionNote}` : 'File uploaded and text extracted.',
        material.extractionNote ? 'warn' : 'success'
      );
      setMeta({ title: '', subject: '' });
    } catch (err) { notify(err.message, 'error'); } finally { setBusy(false); e.target.value = ''; }
  };

  const remove = async (id) => {
    try {
      await api.deleteMaterial(id);
      setMaterials((prev) => prev.filter((m) => m._id !== id));
      notify('Material removed.', 'success');
    } catch (err) { notify(err.message, 'error'); }
  };

  if (loading) return <Loader />;

  return (
    <div className="grid" style={{ gap: 18 }}>
      <SectionCard title="Upload study materials">
        <p className="muted tiny" style={{ marginTop: 0 }}>
          Supported: PDF, DOC/DOCX, TXT, images, PPT/PPTX. Max 15 MB. Uploaded documents become optional context for note generation.
        </p>
        <div className="grid cols-2">
          <label className="field"><span>Title (optional)</span>
            <input value={meta.title} onChange={(e) => setMeta({ ...meta, title: e.target.value })} /></label>
          <label className="field"><span>Subject (optional)</span>
            <input value={meta.subject} onChange={(e) => setMeta({ ...meta, subject: e.target.value })} /></label>
        </div>
        <input type="file" onChange={upload} disabled={busy} accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg,.ppt,.pptx" />
        {busy && <p className="muted tiny">Uploading &amp; extracting…</p>}
      </SectionCard>

      <SectionCard title={`Your materials (${materials.length})`}>
        {materials.length === 0 ? (
          <EmptyState
            emoji="📎"
            title="No materials yet"
            hint="Upload a PDF, DOCX or TXT to use as lecture context. On the Dashboard you can also add sample materials."
          />
        ) : (
          materials.map((m) => (
            <div className="list-row" key={m._id}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 600 }}>{m.title}</div>
                <div className="muted tiny">
                  {m.kind.toUpperCase()} · {(m.size / 1024).toFixed(0)} KB
                  {m.subject && ` · ${m.subject}`}
                  {m.extractedText && ` · ${m.extractedText.length} chars extracted`}
                </div>
                {m.extractionNote && <div className="tiny" style={{ color: 'var(--warn)' }}>{m.extractionNote}</div>}
              </div>
              <button className="btn danger sm" onClick={() => remove(m._id)}>Delete</button>
            </div>
          ))
        )}
      </SectionCard>
    </div>
  );
}
