import { SKILL_COLUMNS } from '../data/resume';

export function Skills() {
  return (
    <section id="stack" className="skills-section site-container">
      <p className="mono-eyebrow reveal">// STACK</p>
      <div className="section-title-wrap reveal">
        <h2 className="section-title">Stack.</h2>
      </div>

      <div className="skills-grid reveal">
        {SKILL_COLUMNS.map((col) => (
          <div key={col.category} className="skill-col">
            <h3 className="skill-cat">{col.category}</h3>
            <ul className="skill-plain-list">
              {col.items.map((item) => (
                <li key={item} className="skill-plain-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
