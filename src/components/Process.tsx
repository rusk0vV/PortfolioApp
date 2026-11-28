import { PROCESS_STEPS } from '../data/resume';

export function Process() {
  return (
    <section id="process" className="process-section">
      <div className="site-container">
        <div className="process-grid">
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className="reveal">
              <p className="process-num">{step.number}</p>
              <div className="process-dot" aria-hidden="true" />
              <h2 className="process-title">{step.title}</h2>
              <p className="process-desc justified">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
