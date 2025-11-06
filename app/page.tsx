"use client";

import { useMemo, useState } from 'react';
import { generateVfxPlan, toMarkdown } from '@/lib/generator';

export default function HomePage() {
  const [input, setInput] = useState<string>(
    'Location: Ancient temple in jungle\nMood: Mystical, tense\nTime: Night, monsoon rain\nCharacters: Lone warrior\nEffects: Fire torches, heavy rain, ground fog, sparks\nCamera: Handheld, slow push-in, low angle\nStyle: Atmospheric, cinematic, volumetric lighting'
  );
  const [result, setResult] = useState<ReturnType<typeof generateVfxPlan> | null>(null);
  const [busy, setBusy] = useState(false);

  const md = useMemo(() => (result ? toMarkdown(result) : ''), [result]);

  function onGenerate() {
    setBusy(true);
    try {
      const plan = generateVfxPlan(input);
      setResult(plan);
    } finally {
      setBusy(false);
    }
  }

  function onCopy() {
    if (!result) return;
    navigator.clipboard.writeText(md);
  }

  function onDownload() {
    if (!result) return;
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vfx-plan.md';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid">
      <section className="panel">
        <h2>Scene Input</h2>
        <p className="hint">Describe the scene: location, mood, characters, effects, time of day, camera style.</p>
        <textarea
          className="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
        />
        <div className="row">
          <button className="btn primary" onClick={onGenerate} disabled={busy}>
            {busy ? 'Generating?' : 'Generate Plan'}
          </button>
          <button className="btn" onClick={() => setResult(null)}>Reset</button>
        </div>
        <p className="small">Language: Marathi + English (tech) ? Tone: Cinematic ? Audience: VFX artists, AI</p>
      </section>

      <section className="panel">
        <h2>Output</h2>
        {!result && <div className="empty">No output yet. Generate to see the plan.</div>}
        {result && (
          <div className="output">
            <div className="row end">
              <button className="btn" onClick={onCopy}>Copy Markdown</button>
              <button className="btn" onClick={onDownload}>Download .md</button>
            </div>
            <article>
              <h3>1) Scene Layout & Environment Setup</h3>
              <pre className="mono">{result.layout}</pre>

              <h3>2) Particle Simulation</h3>
              <pre className="mono">{result.particles}</pre>

              <h3>3) Lighting & Shadows</h3>
              <pre className="mono">{result.lighting}</pre>

              <h3>4) Camera Angles & Movement</h3>
              <pre className="mono">{result.camera}</pre>

              <h3>5) Character Animation & Rigging</h3>
              <pre className="mono">{result.character}</pre>

              <h3>6) Compositing & Color Grading</h3>
              <pre className="mono">{result.compositing}</pre>

              <h3>7) Final Rendering & Export</h3>
              <pre className="mono">{result.render}</pre>

              <h3>Bonus: Export Format & Optimization Tips</h3>
              <pre className="mono">{result.exportTips}</pre>
            </article>
          </div>
        )}
      </section>
    </div>
  );
}
