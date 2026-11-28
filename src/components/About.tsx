import { ABOUT_META } from '../data/resume';

export function About() {
  return (
    <section id="about" className="about-section">
      <p className="eyebrow reveal-left" style={{ marginBottom: '28px' }}>
        ABOUT
      </p>

      <h2 className="about-quote reveal">
        A builder who thinks in <em>systems,</em>
        <br />
        not just <span className="text-grad-red">features.</span>
      </h2>

      <div className="flex flex-wrap reveal" style={{ gap: '40px' }}>
        {ABOUT_META.map((item) => (
          <div key={item.key} className="flex flex-col" style={{ gap: '4px' }}>
            <span className="meta-key">{item.key}</span>
            <span className={`meta-val ${item.accent ? 'text-grad-blue' : ''}`}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
