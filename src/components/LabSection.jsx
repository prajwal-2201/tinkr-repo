import { useState } from 'react';
import { LAB_BLUEPRINTS, LAB_PRESETS } from '../data/siteData';

export default function LabSection() {
  const [concept, setConcept] = useState('');
  const [selectedPreset, setSelectedPreset] = useState('subscription product');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState({
    label: 'Output / Awaiting input',
    title: 'Every system starts as a question.',
    description:
      'Choose a starting point or enter your own concept, then put it through the lab.',
    stack: [],
  });

  const handlePreset = (id) => {
    setSelectedPreset(id);
    setConcept(id);
  };

  const handleRefine = async () => {
    if (busy) return;
    const idea = (concept.trim() || selectedPreset || 'a new product idea').slice(0, 80);
    setBusy(true);
    setResult({
      label: 'Output / Refining concept…',
      title: 'Inspecting the idea.',
      description: 'Removing assumptions. Finding the useful core.',
      stack: [],
    });

    try {
      const res = await fetch('/api/refine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ concept: idea }),
      });
      if (!res.ok) throw new Error('API unavailable');
      const data = await res.json();
      setTimeout(() => {
        setResult(data);
        setBusy(false);
      }, 380);
    } catch {
      const fallback = LAB_BLUEPRINTS[idea.toLowerCase()] || {
        label: 'Output / Production direction',
        title: 'A testable product architecture',
        description: `For "${idea}", identify the core user and one valuable workflow. Prototype it, test the riskiest assumption, then define the data model, delivery path, and scale only where evidence warrants it.`,
        stack: ['Discovery Prototype', 'Core Data Model', 'Iterative Ship'],
      };
      setTimeout(() => {
        setResult(fallback);
        setBusy(false);
      }, 380);
    }
  };

  return (
    <section id="lab" className="section lab" data-section="06" aria-labelledby="lab-title">
      <div className="shell lab-grid">
        <div className="lab-copy">
          <span className="mono">06 / The R&amp;D sandbox</span>
          <h2 id="lab-title">
            RAW IN.
            <br />
            CLEAR OUT.
          </h2>
          <p>
            Raccoons submerge what they find to inspect it. We do the same with ideas: prototype,
            pressure-test, strip away the unnecessary, and surface an architecture ready for the
            real world.
          </p>
          <span className="lab-aside mono">
            A useful first direction, not a substitute for discovery ↗
          </span>
        </div>

        <div className="lab-station">
          <div className="station-top mono">
            <span>Station 001 / Concept refinement</span>
            <span>Interactive study</span>
          </div>
          <div className="station-body">
            <label className="lab-label mono" htmlFor="concept-input">
              01 / Name your raw concept
            </label>
            <input
              id="concept-input"
              className="concept-input"
              type="text"
              maxLength={80}
              placeholder="An idea worth testing…"
              autoComplete="off"
              value={concept}
              onChange={(e) => {
                setConcept(e.target.value);
                setSelectedPreset('');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleRefine();
                }
              }}
            />

            <div className="presets" aria-label="Concept examples">
              {LAB_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={`preset ${selectedPreset === preset.id ? 'active' : ''}`}
                  onClick={() => handlePreset(preset.id)}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="solid-btn douse-btn"
              disabled={busy}
              onClick={handleRefine}
            >
              <span>Submerge &amp; refine</span>
              <span aria-hidden="true">↓</span>
            </button>
          </div>

          <div className={`tank ${busy ? 'dousing' : ''}`} aria-hidden="true">
            <span className="tank-mark">INPUT ─── INSPECT ─── OUTPUT</span>
          </div>

          <div className="result" role="status" aria-live="polite">
            <span className="mono">{result.label}</span>
            <h3>{result.title}</h3>
            <p>{result.description}</p>
            {result.stack && result.stack.length > 0 && (
              <div className="stack-chips">
                {result.stack.map((item) => (
                  <span key={item} className="stack-chip mono">
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
