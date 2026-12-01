import { forwardRef } from 'react';
import { PROCESS_STEPS } from '../data/resume';

export const Process = forwardRef<HTMLElement, { processProgress: number }>(
  function Process({ processProgress }, ref) {
    return (
      <section
        id="trajectory"
        ref={ref}
        className="sd-process-band"
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty('--mx', `${Math.round(e.clientX - rect.left)}px`);
          e.currentTarget.style.setProperty('--my', `${Math.round(e.clientY - rect.top)}px`);
        }}
      >
        <div className="sd-halftone" aria-hidden="true" />
        <div className="sd-halftone sd-halftone--lg" aria-hidden="true" />
        <div className="sd-container">
          <div className="sd-process-header">
            <h2 className="sd-process-h2">
              From algorithmic rigor
              <br />
              to shipped systems.
            </h2>

            <div className="sd-process-metrics sd-tabular">
              <div className="sd-metric-chip">
                <span className="sd-metric-val">1,200+</span>
                <span className="sd-metric-lbl">DSA Solved</span>
              </div>
              <div className="sd-metric-chip">
                <span className="sd-metric-val">1613</span>
                <span className="sd-metric-lbl">CodeChef</span>
              </div>
              <div className="sd-metric-chip">
                <span className="sd-metric-val">8.7</span>
                <span className="sd-metric-lbl">IIIT CGPA</span>
              </div>
            </div>
          </div>

          <svg
            className="sd-timeline-svg"
            viewBox="0 0 1060 24"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line
              x1="8"
              y1="12"
              x2="1052"
              y2="12"
              stroke="rgba(242,238,230,0.22)"
              strokeWidth="2"
            />
            <line
              x1="8"
              y1="12"
              x2={8 + 1044 * processProgress}
              y2="12"
              stroke="#F2EEE6"
              strokeWidth="2.5"
            />
            <circle cx="8" cy="12" r="5" fill="#F2EEE6" />
            <circle
              cx="366"
              cy="12"
              r="5"
              fill={processProgress >= 0.35 ? '#F2EEE6' : '#3A1FFF'}
              stroke="#F2EEE6"
              strokeWidth="2"
            />
            <circle
              cx="724"
              cy="12"
              r="5"
              fill={processProgress >= 0.7 ? '#F2EEE6' : '#3A1FFF'}
              stroke="#F2EEE6"
              strokeWidth="2"
            />
          </svg>

          <div className="sd-process-grid">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number}>
                <h3 className="sd-step-title">{step.title}</h3>
                <p className="sd-step-copy">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
);
