import { MORPH_STEPS } from '../data/resume';
import { useMorphScroll } from '../hooks/useMorphScroll';

export function MorphDemo() {
  const { ref, step, setStep } = useMorphScroll(MORPH_STEPS.length);
  const current = MORPH_STEPS[step] ?? MORPH_STEPS[0];

  return (
    <section id="how-i-think" ref={ref} className="morph-outer">
      <div className="morph-panel">
        <div className="flex justify-between items-center gap-4 flex-wrap">
          <span className="morph-eyebrow">// HOW I THINK</span>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2" role="tablist" aria-label="Statement steps">
              {MORPH_STEPS.map((s, idx) => (
                <button
                  key={s.badge}
                  type="button"
                  role="tab"
                  aria-selected={idx === step}
                  aria-label={`View ${s.badge}`}
                  onClick={() => setStep(idx)}
                  className={`morph-step-dot ${idx === step ? 'morph-step-dot--active' : ''}`}
                />
              ))}
            </div>
            <span className="morph-step-badge">{current.badge}</span>
          </div>
        </div>

        <div className="morph-canvas">
          <p
            className="morph-statement"
            style={{
              fontSize: `${current.size}px`,
              fontWeight: current.weight,
              letterSpacing: current.tracking,
            }}
          >
            {current.before}
            <span className="morph-hl">{current.highlight}</span>
            {current.after}
          </p>

          <aside className="morph-inspector" aria-label="Live typography properties">
            <p className="inspector-title">Properties</p>
            <div className="inspector-row flex justify-between items-center">
              <span className="inspector-key">Size</span>
              <span className="inspector-val">{current.size}px</span>
            </div>
            <div className="inspector-row flex justify-between items-center">
              <span className="inspector-key">Weight</span>
              <span className="inspector-val">{current.weight}</span>
            </div>
            <div className="inspector-row flex justify-between items-center">
              <span className="inspector-key">Tracking</span>
              <span className="inspector-val">{current.tracking}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
