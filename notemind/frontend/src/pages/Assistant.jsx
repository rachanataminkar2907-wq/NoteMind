import { useEffect, useRef, useState } from 'react';
import { api } from '../api/client.js';
import { useApp } from '../context/AppContext.jsx';
import { Banner, SectionCard } from '../components/ui.jsx';

export default function Assistant() {
  const { notify, status } = useApp();
  const [lectures, setLectures] = useState([]);
  const [lectureId, setLectureId] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    api.listLectures().then(setLectures).catch(() => {});
    api.aiQuestions().then((r) => setSuggestions(r.suggestions || [])).catch(() => {});
  }, []);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = async (question) => {
    const text = (question ?? input).trim();
    if (!text) return;
    setInput('');
    const history = messages.map((m) => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.content }));
    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    setBusy(true);
    try {
      const res = await api.chat({ question: text, lectureId: lectureId || undefined, history });
      setMessages((prev) => [
        ...prev,
        { role: 'ai', content: res.answer || 'No answer returned.', notice: res.keyNotSet ? res.notice : '' },
      ]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: 'ai', content: `Sorry, something went wrong: ${err.message}` }]);
      notify(err.message, 'error');
    } finally { setBusy(false); }
  };

  return (
    <div className="grid" style={{ gap: 18 }}>
      {!status.aiConfigured && (
        <Banner tone="warn" title="AI key not set.">
          The assistant returns rule-based demo answers until you configure LLM_API_KEY in your backend .env.
        </Banner>
      )}
      <SectionCard title="Ask about your lecture">
        <label className="field"><span>Use lecture as context (optional)</span>
          <select value={lectureId} onChange={(e) => setLectureId(e.target.value)}>
            <option value="">No context — general questions</option>
            {lectures.map((l) => <option key={l._id} value={l._id}>{l.subject} — {l.topic}</option>)}
          </select>
        </label>

        <div className="chat-window">
          {messages.length === 0 && (
            <p className="muted" style={{ margin: 'auto' }}>Ask anything — definitions, examples, formula breakdowns or a summary.</p>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`msg ${m.role}`}>
              {m.content}
              {m.notice && <div style={{ marginTop: 6, fontSize: 12, opacity: .85 }}>{m.notice}</div>}
            </div>
          ))}
          {busy && <div className="msg ai"><span className="spinner" /></div>}
          <div ref={endRef} />
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
          <input
            value={input}
            placeholder="Type your question…"
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
          />
          <button className="btn" onClick={() => send()} disabled={busy}>Send</button>
        </div>

        {suggestions.length > 0 && (
          <div style={{ marginTop: 12 }}>
            {suggestions.map((s, i) => (
              <button key={i} className="tag" style={{ cursor: 'pointer', border: 'none' }} onClick={() => send(s)}>{s}</button>
            ))}
          </div>
        )}
      </SectionCard>
    </div>
  );
}
