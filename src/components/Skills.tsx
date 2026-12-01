import { SKILL_COLUMNS, SKILL_TO_PROJECT } from '../data/resume';

interface SkillsProps {
  selectedSkill: string | null;
  onToggleSkill: (skill: string) => void;
}

export function Skills({ selectedSkill, onToggleSkill }: SkillsProps) {
  return (
    <section id="stack" className="sd-stack-section sd-container">
      <div className="sd-section-head">
        <h2 className="sd-h2">Technical stack.</h2>
        <span className="sd-work-hint">
          Click a technology to highlight matching projects above
        </span>
      </div>

      <div className="sd-stack-grid">
        {SKILL_COLUMNS.map((col) => (
          <div key={col.category} className="sd-stack-col">
            <h3 className="sd-stack-cat">{col.category}</h3>
            <ul className="sd-stack-list">
              {col.items.map((item) => {
                const active = selectedSkill === item;
                const linked = SKILL_TO_PROJECT[item];
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => onToggleSkill(item)}
                      className={`sd-stack-btn ${active ? 'sd-stack-btn--active' : ''}`}
                    >
                      <span>{item}</span>
                      {linked && <span className="sd-stack-tag">{linked}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
