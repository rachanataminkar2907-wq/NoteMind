import { useState } from 'react';

export const SPEAKER_PRESETS = {
  lecture: ['Faculty', 'Guest Lecturer', 'Me (Student)'],
  meeting: ['Participant', 'Chairperson', 'Me'],
};

export default function SpeakerPicker({ mode = 'lecture', value, onChange, customOptions = [] }) {
  const [custom, setCustom] = useState('');
  const presets = [...(SPEAKER_PRESETS[mode] || ['Speaker']), ...customOptions];

  const addCustom = () => {
    const name = custom.trim();
    if (!name) return;
    onChange(name);
    setCustom('');
  };

  return (
    <div className="note-block">
      <label className="field" style={{ marginBottom: 8 }}>
        <span>🎙️ Speaker Focus — attribute new speech to:</span>
        <div className="pill-group" style={{ flexWrap: 'wrap' }}>
          {presets.map((name) => (
            <button
              key={name}
              type="button"
              className={`pill ${value === name ? 'active' : ''}`}
              onClick={() => onChange(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </label>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={custom}
          placeholder="Add a specific person (e.g. Prof. Rao)"
          onChange={(e) => setCustom(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addCustom()}
        />
        <button type="button" className="btn ghost sm" onClick={addCustom}>Add</button>
      </div>
      <p className="muted tiny" style={{ marginTop: 6 }}>
        Note: this tags speech to the selected speaker. True per-voice separation (diarization) requires a paid speech service.
      </p>
    </div>
  );
}
