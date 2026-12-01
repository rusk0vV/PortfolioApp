import { CSSProperties, forwardRef, useRef } from 'react';
import { MORPH_STEPS } from '../data/resume';

interface MorphDemoProps {
  morphProgress: number;
  onManualScrub: (progress: number, holdMs?: number) => void;
  onReleaseManual: () => void;
}

export const MorphDemo = forwardRef<HTMLElement, MorphDemoProps>(function MorphDemo(
  { morphProgress, onManualScrub, onReleaseManual },
  ref
) {
  const stepIdx = Math.min(
    MORPH_STEPS.length - 1,
    Math.floor(morphProgress * MORPH_STEPS.length)
  );
  const activeStatement = MORPH_STEPS[stepIdx] ?? MORPH_STEPS[0];

  const liveSize = Math.round(22 + morphProgress * 24);
  const liveWeight = Math.round(420 + morphProgress * 380);
  const liveWidth = Math.round(86 + morphProgress * 14);
  const liveOpsz = Math.round(24 + morphProgress * 72);
  const liveTracking = (-0.015 - morphProgress * 0.03).toFixed(3);

  // 3D tilt is driven from the parent shell, so the pointer target never moves
  const shellRef = useRef<HTMLDivElement>(null);

  const handleTilt = (e: React.PointerEvent<HTMLDivElement>) => {
    const shell = shellRef.current;
    if (!shell) return;
    if (e.pointerType === 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = shell.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    shell.style.setProperty('--tilt-x', `${(-ny * 5).toFixed(2)}deg`);
    shell.style.setProperty('--tilt-y', `${(nx * 6).toFixed(2)}deg`);
    shell.style.setProperty('--glare-x', `${((nx + 0.5) * 100).toFixed(1)}%`);
    shell.style.setProperty('--glare-y', `${((ny + 0.5) * 100).toFixed(1)}%`);
  };

  const resetTilt = () => {
    const shell = shellRef.current;
    if (!shell) return;
    shell.style.setProperty('--tilt-x', '0deg');
    shell.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <section id="specimen" ref={ref} className="sd-morph-wrap">
      <div
        ref={shellRef}
        className="sd-morph-shell"
        onPointerMove={handleTilt}
        onPointerLeave={resetTilt}
        style={{ '--morph-mix': `${Math.round(morphProgress * 100)}%` } as CSSProperties}
      >
        <div className="sd-morph-top">
          <div>
            <h2 className="sd-morph-title">Engineering convictions</h2>
            <p className="sd-morph-sub">
              Scroll or drag the axis scrubber — variable letterforms interpolate live
            </p>
          </div>

          <div className="sd-step-pills" role="tablist" aria-label="Conviction presets">
            {MORPH_STEPS.map((s, idx) => (
              <button
                key={s.badge}
                type="button"
                role="tab"
                aria-selected={stepIdx === idx}
                onClick={() => onManualScrub(idx / (MORPH_STEPS.length - 1), 1800)}
                className={`sd-step-btn sd-tabular ${
                  stepIdx === idx ? 'sd-step-btn--active' : ''
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="sd-morph-stage">
          <p
            className="sd-morph-specimen"
            style={{
              fontSize: `${liveSize}px`,
              fontWeight: liveWeight,
              letterSpacing: `${liveTracking}em`,
              fontVariationSettings: `'opsz' ${liveOpsz}, 'wdth' ${liveWidth}, 'wght' ${liveWeight}`,
            }}
          >
            {activeStatement.before}
            <em className="sd-morph-accent">{activeStatement.highlight}</em>
            {activeStatement.after}
          </p>

          <aside className="sd-inspector sd-tabular" aria-label="Variable font inspector">
            <div className="sd-inspector-head">
              <span>Variable Axes</span>
              <span className="sd-live-dot" aria-hidden="true" />
            </div>
            <div className="sd-inspector-row">
              <span className="sd-inspector-k">Size</span>
              <span className="sd-inspector-v">{liveSize}px</span>
            </div>
            <div className="sd-inspector-row">
              <span className="sd-inspector-k">wght</span>
              <span className="sd-inspector-v">{liveWeight}</span>
            </div>
            <div className="sd-inspector-row">
              <span className="sd-inspector-k">wdth</span>
              <span className="sd-inspector-v">{liveWidth}%</span>
            </div>
            <div className="sd-inspector-row">
              <span className="sd-inspector-k">opsz</span>
              <span className="sd-inspector-v">{liveOpsz}pt</span>
            </div>
            <div className="sd-inspector-row">
              <span className="sd-inspector-k">Tracking</span>
              <span className="sd-inspector-v">{liveTracking}em</span>
            </div>

            <div className="sd-scrub-wrap">
              <label htmlFor="sd-axis-scrub" className="sd-scrub-label">
                <span>Scrub axis</span>
                <span>{Math.round(morphProgress * 100)}%</span>
              </label>
              <input
                id="sd-axis-scrub"
                type="range"
                min={0}
                max={100}
                value={Math.round(morphProgress * 100)}
                onChange={(e) => onManualScrub(Number(e.target.value) / 100)}
                onBlur={onReleaseManual}
                className="sd-scrub-range"
              />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
});
