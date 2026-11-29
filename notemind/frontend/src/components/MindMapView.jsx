import { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

let initialized = false;

export default function MindMapView({ code }) {
  const ref = useRef(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!initialized) {
      mermaid.initialize({
        startOnLoad: false,
        theme: 'base',
        themeVariables: {
          primaryColor: '#ede9fe',
          primaryTextColor: '#3b0764',
          primaryBorderColor: '#8b5cf6',
          lineColor: '#a78bfa',
          fontFamily: 'Inter, sans-serif',
        },
      });
      initialized = true;
    }
    let cancelled = false;
    const render = async () => {
      if (!code || !ref.current) return;
      try {
        const { svg } = await mermaid.render(`mm-${Math.random().toString(36).slice(2)}`, code);
        if (!cancelled) ref.current.innerHTML = svg;
      } catch (e) {
        if (!cancelled) setError('This mind map could not be rendered. Try regenerating it from the notes.');
      }
    };
    render();
    return () => { cancelled = true; };
  }, [code]);

  if (error) return <p className="tiny" style={{ color: 'var(--danger)' }}>{error}</p>;
  return <div className="mindmap"><div ref={ref} /></div>;
}
