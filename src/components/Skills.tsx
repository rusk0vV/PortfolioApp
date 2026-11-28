import { SKILLS_DATA } from '../data/resume';

export function Skills() {
  const delays = ['d1', 'd2', 'd3', 'd4'];

  return (
    <section id="skills" className="section-block">
      <div className="section-header flex justify-between items-center">
        <span className="eyebrow reveal-left">SKILLS</span>
        <span className="section-number">03</span>
      </div>

      <div className="skills-grid">
        {SKILLS_DATA.map((group, idx) => (
          <div
            key={group.category}
            className={`skill-cell reveal ${delays[idx] ?? 'd1'}`}
          >
            <p className="skill-category">{group.category}</p>
            <div className="skill-list">
              {group.items.map((item) => (
                <span key={item} className="skill-item">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
