import { useEffect, useRef, useState } from 'react';

function getRecognition() {
  const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
  return Ctor ? new Ctor() : null;
}

export default function Recorder({
  onSegment,
  onStateChange,
  speaker,
  supportedLabel = 'Live microphone (browser Web Speech)',
}) {
  const [state, setState] = useState('idle');
  const [supported, setSupported] = useState(true);
  const [error, setError] = useState('');
  const recognitionRef = useRef(null);
  const keepAliveRef = useRef(false);

  useEffect(() => () => {
    keepAliveRef.current = false;
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch { /* ignore */ }
    }
  }, []);

  const report = (next) => {
    setState(next);
    onStateChange?.(next);
  };

  const start = () => {
    setError('');
    const recognition = getRecognition();
    if (!recognition) {
      setSupported(false);
      setError('This browser does not support the Web Speech API. Use Chrome/Edge, or run the labelled Demo Stream.');
      return;
    }
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        const text = result[0].transcript.trim();
        if (!text) continue;
        if (result.isFinal) {
          onSegment?.({ text, speaker, source: 'live' });
        }
      }
    };
    recognition.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
        setError('Microphone permission denied. Allow access in your browser, then try again.');
      } else if (e.error === 'no-speech') {
        setError('No speech detected yet — keep speaking or check your microphone.');
      } else {
        setError(`Microphone error: ${e.error}`);
      }
    };
    recognition.onend = () => {
      if (keepAliveRef.current) {
        try { recognition.start(); } catch { /* restart guard */ }
      } else {
        report('idle');
      }
    };

    keepAliveRef.current = true;
    recognitionRef.current = recognition;
    try {
      recognition.start();
      report('recording');
    } catch {
      setError('Could not start the microphone. It may already be in use.');
      report('idle');
    }
  };

  const pause = () => {
    keepAliveRef.current = false;
    try { recognitionRef.current?.stop(); } catch { /* ignore */ }
    report('paused');
  };

  const resume = () => {
    keepAliveRef.current = true;
    try { recognitionRef.current?.start(); report('recording'); } catch { setError('Could not resume the microphone.'); }
  };

  const stop = () => {
    keepAliveRef.current = false;
    try { recognitionRef.current?.stop(); } catch { /* ignore */ }
    recognitionRef.current = null;
    report('idle');
  };

  const recording = state === 'recording';

  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
        <div className="card-title" style={{ margin: 0 }}>
          {recording && <span className="rec-dot pulse" style={{ marginRight: 8 }} />}
          {supportedLabel}
        </div>
        <span className={`chip ${recording ? 'off' : 'on'}`}>{state}</span>
      </div>

      <div className="btn-row">
        {state === 'idle' && <button className="btn" onClick={start}>● Start recording</button>}
        {recording && <button className="btn ghost" onClick={pause}>⏸ Pause</button>}
        {state === 'paused' && <button className="btn" onClick={resume}>▶ Resume</button>}
        {state !== 'idle' && <button className="btn danger" onClick={stop}>■ Stop</button>}
      </div>

      {!supported && (
        <p className="muted tiny" style={{ marginTop: 10 }}>
          Unsupported browser — use the "Demo Stream" button to explore, or open NoteMind in Chrome/Edge.
        </p>
      )}
      {error && <p className="tiny" style={{ marginTop: 10, color: 'var(--danger)' }}>{error}</p>}
      <p className="muted tiny" style={{ marginTop: 10 }}>
        Speaking as: <strong>{speaker}</strong>. Change the speaker focus below to reassign new speech.
      </p>
    </div>
  );
}
