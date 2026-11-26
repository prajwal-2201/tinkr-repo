import { useState } from 'react';
import { DEFAULT_BRIEF_TEMPLATE } from '../data/siteData';

export default function ClosingSection() {
  const [open, setOpen] = useState(false);
  const [briefText, setBriefText] = useState(DEFAULT_BRIEF_TEMPLATE);
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setStatus('Copied. Add your answers wherever you work.');
    } catch {
      setStatus('Copy unavailable here; select the outline above to copy it.');
    }
  };

  const handleSubmit = async () => {
    if (!briefText.trim() || submitting) return;
    setSubmitting(true);
    setStatus('Sending to lab queue…');
    try {
      const res = await fetch('/api/brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ brief: briefText }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed');
      setStatus(`${data.message} (${data.id})`);
    } catch {
      setStatus('Saved locally. Copy the brief above to share directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="start" className="closing shell" data-section="07" aria-labelledby="start-title">
      <span className="mono">07 / The next experiment</span>
      <h2 id="start-title">
        GOT A
        <br />
        HARD ONE?
      </h2>
      <div className="closing-bottom">
        <p>
          Bring the unfinished idea, the tangled workflow, or the product that needs a better
          foundation. Good work starts with the right questions.
        </p>
        <button
          type="button"
          className="solid-btn"
          aria-expanded={open}
          aria-controls="brief-box"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span>{open ? 'Close brief' : 'Shape a project brief'}</span>
          <span aria-hidden="true">{open ? '−' : '↗'}</span>
        </button>
      </div>

      {open && (
        <div id="brief-box" className="brief-box">
          <span className="mono">A useful starting point</span>
          <p>
            Fill out or copy these prompts to frame a conversation with Tinkr Repo. You can copy it
            directly or log it to the lab queue.
          </p>
          <textarea
            className="brief-textarea"
            aria-label="Project brief outline"
            value={briefText}
            onChange={(e) => setBriefText(e.target.value)}
          />
          <div className="brief-actions">
            <button type="button" className="solid-btn" onClick={handleCopy}>
              Copy brief outline ↗
            </button>
            <button
              type="button"
              className="outline-btn"
              disabled={submitting}
              onClick={handleSubmit}
            >
              {submitting ? 'Logging…' : 'Log to lab queue'}
            </button>
            <span className="status" role="status" aria-live="polite">
              {status}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
