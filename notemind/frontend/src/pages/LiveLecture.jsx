import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { io } from 'socket.io-client';
import { api, pdfUrl } from '../api/client.js';
import { useApp } from '../context/AppContext.jsx';
import { Banner, SectionCard } from '../components/ui.jsx';
import Recorder from '../components/Recorder.jsx';
import SpeakerPicker from '../components/SpeakerPicker.jsx';
import TranscriptView from '../components/TranscriptView.jsx';
import NoteView from '../components/NoteView.jsx';

export default function LiveLecture() {
  const { notify } = useApp();
  const [params] = useSearchParams();
  const [form, setForm] = useState({ subject: '', topic: '', description: '' });
  const [speaker, setSpeaker] = useState('Faculty');
  const [lecture, setLecture] = useState(null);
  const [segments, setSegments] = useState([]);
  const [busy, setBusy] = useState('');
  const socketRef = useRef(null);
  const lectureRef = useRef(null);

  useEffect(() => { lectureRef.current = lecture?._id || null; }, [lecture]);

  const ensureSocket = useCallback(() => {
    if (socketRef.current) return socketRef.current;
    const socket = io('/', { path: '/socket.io', transports: ['websocket', 'polling'] });
    socket.on('live:segment', (seg) => {
      setSegments((prev) => [...prev, seg]);
      if (lectureRef.current) api.addLectureSegment(lectureRef.current, seg).catch(() => {});
    });
    socket.on('live:demo-ended', () => notify('Demo stream finished. Generate notes when ready.', 'info'));
    socket.on('connect_error', () => notify('Live channel unavailable — demo stream paused.', 'warn'));
    socketRef.current = socket;
    return socket;
  }, [notify]);

  useEffect(() => () => socketRef.current?.disconnect(), []);

  useEffect(() => {
    const id = params.get('id');
    if (!id) return;
    api.getLecture(id).then((lec) => {
      setLecture(lec);
      setSegments(lec.transcript || []);
      setSpeaker(lec.targetSpeaker || 'Faculty');
      setForm({ subject: lec.subject, topic: lec.topic, description: lec.description || '' });
    }).catch((err) => notify(err.message, 'error'));
  }, [params, notify]);

  const createSession = useCallback(async () => {
    if (!form.subject.trim() || !form.topic.trim()) {
      notify('Please enter both a subject and a topic.', 'warn');
      return null;
    }
    setBusy('create');
    try {
      const lec = await api.createLecture({ ...form, targetSpeaker: speaker });
      setLecture(lec);
      setSegments([]);
      notify('Lecture session started.', 'success');
      return lec;
    } catch (err) { notify(err.message, 'error'); return null; } finally { setBusy(''); }
  }, [form, speaker, notify]);

  const startDemoStream = async () => {
    const lec = lecture || await createSession();
    if (!lec) return;
    const socket = ensureSocket();
    setBusy('demo');
    socket.emit('live:start', { sessionType: 'lecture', sessionId: lec._id, targetSpeaker: speaker, topic: lec.topic, mode: 'demo', interval: 2200 });
    notify('Demo stream started — segments are labelled "simulated", not real microphone audio.', 'warn');
    setBusy('');
  };

  const handleMicSegment = async (seg) => {
    const lec = lecture || await createSession();
    if (!lec) return;
    setSegments((prev) => [...prev, { ...seg, at: new Date().toISOString() }]);
    api.addLectureSegment(lec._id, seg).catch(() => {});
  };

  const generate = async () => {
    if (!lecture) return notify('Start a session and capture some speech first.', 'warn');
    if (!segments.length) return notify('No transcript yet. Record or run the demo stream.', 'warn');
    setBusy('generate');
    try {
      const res = await api.generateNotes(lecture._id);
      setLecture(res.lecture);
      if (res.keyNotSet) notify('AI key not set — notes generated with the built-in rule engine.', 'warn');
      else notify(`Notes generated (${res.generatedBy}).`, 'success');
    } catch (err) { notify(err.message, 'error'); } finally { setBusy(''); }
  };

  const attachMaterial = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !lecture) return;
    setBusy('upload');
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('subject', lecture.subject);
      const material = await api.uploadMaterial(formData);
      const updated = await api.attachMaterial(lecture._id, material._id);
      setLecture(updated);
      notify(`"${material.title}" attached as lecture context.`, 'success');
    } catch (err) { notify(err.message, 'error'); } finally { setBusy(''); e.target.value = ''; }
  };

  const notes = lecture?.notes || null;
  const stats = useMemo(
    () => ({ total: segments.length, faculty: segments.filter((s) => /faculty|teacher|professor/i.test(s.speaker)).length }),
    [segments]
  );

  return (
    <div>
      {!lecture ? (
        <SectionCard title="Set up a live lecture">
          <Banner tone="info">No keys are required. You can record with your microphone (Chrome/Edge) or run the labelled demo stream.</Banner>
          <div className="grid cols-2">
            <label className="field"><span>Subject *</span>
              <input value={form.subject} placeholder="e.g. Computer Science" onChange={(e) => setForm({ ...form, subject: e.target.value })} /></label>
            <label className="field"><span>Lecture topic *</span>
              <input value={form.topic} placeholder="e.g. Machine Learning Basics" onChange={(e) => setForm({ ...form, topic: e.target.value })} /></label>
          </div>
          <label className="field"><span>Description (optional)</span>
            <textarea value={form.description} placeholder="Any details about the lecture" onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
          <SpeakerPicker value={speaker} onChange={setSpeaker} />
          <div className="btn-row">
            <button className="btn" onClick={startDemoStream} disabled={busy}>
              {busy ? 'Working…' : '▶ Start with demo stream'}
            </button>
            <button className="btn ghost" onClick={createSession} disabled={busy}>Create &amp; record with mic</button>
          </div>
        </SectionCard>
      ) : (
        <div className="grid" style={{ gap: 18 }}>
          <Banner tone="info">
            <strong>{lecture.subject} — {lecture.topic}</strong> · Status: {lecture.status} · Segments: {stats.total} (faculty: {stats.faculty})
          </Banner>

          <div className="grid cols-2">
            <div className="grid" style={{ gap: 18 }}>
              <Recorder onSegment={handleMicSegment} speaker={speaker} />
              <SpeakerPicker
                value={speaker}
                onChange={(s) => { setSpeaker(s); api.updateLecture(lecture._id, { targetSpeaker: s }).catch(() => {}); }}
              />
              <div className="btn-row">
                <button className="btn ghost" onClick={startDemoStream} disabled={busy}>▶ Demo stream</button>
                <button className="btn ghost" onClick={() => socketRef.current?.emit('live:pause')}>⏸ Pause stream</button>
                <button className="btn ghost" onClick={() => socketRef.current?.emit('live:resume')}>▶ Resume stream</button>
                <button className="btn ghost" onClick={() => socketRef.current?.emit('live:stop')}>■ Stop stream</button>
              </div>
            </div>
            <TranscriptView
              segments={segments}
              onClear={async () => {
                setSegments([]);
                try { await api.getLecture(lecture._id); } catch { /* ignore */ }
              }}
            />
          </div>

          <SectionCard title="Reference documents (optional)">
            <p className="muted tiny" style={{ marginTop: 0 }}>Attach PDF / DOCX / TXT / images as extra context. Notes work without them too.</p>
            <input type="file" onChange={attachMaterial} disabled={busy === 'upload'} accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg,.ppt,.pptx" />
            {lecture.materials?.length > 0 && (
              <div style={{ marginTop: 10 }}>
                {lecture.materials.map((m) => <span className="tag" key={m._id}>{m.title}</span>)}
              </div>
            )}
          </SectionCard>

          <SectionCard
            title="Generated notes"
            actions={
              <div className="btn-row">
                <button className="btn" onClick={generate} disabled={busy === 'generate'}>
                  {busy === 'generate' ? 'Generating…' : '✨ Generate notes'}
                </button>
                <a className="btn ghost sm" href={pdfUrl.lecture(lecture._id)} target="_blank" rel="noreferrer">⬇ PDF</a>
              </div>
            }
          >
            <NoteView
              notes={notes}
              onSave={async (n) => {
                const res = await api.saveNotes(lecture._id, n);
                setLecture(res);
                notify('Notes saved.', 'success');
              }}
            />
          </SectionCard>
        </div>
      )}
    </div>
  );
}
