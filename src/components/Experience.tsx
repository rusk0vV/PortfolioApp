import { EXPERIENCE_DATA } from '../data/resume';

export function Experience() {
  return (
    <section id="experience" className="section-block">
      <div className="section-header flex justify-between items-center">
        <span className="eyebrow reveal-left">EXPERIENCE</span>
        <span className="section-number">01</span>
      </div>

      <div className="experience-grid">
        <div className="experience-left reveal-left">
          <p className="exp-period">{EXPERIENCE_DATA.period}</p>
          <h2 className="exp-company">
            <span className="text-grad-blue">{EXPERIENCE_DATA.companyPrefix}</span>
            {EXPERIENCE_DATA.companySuffix}
          </h2>
          <p className="exp-role">{EXPERIENCE_DATA.role}</p>
        </div>

        <div className="experience-right reveal">
          <h3 className="exp-subtitle">{EXPERIENCE_DATA.subtitle}</h3>
          <div className="flex flex-col gap-4">
            {EXPERIENCE_DATA.bullets.map((bullet) => (
              <div key={bullet.index} className="flex items-start gap-4">
                <span className="exp-bullet-idx">{bullet.index}</span>
                <p className="exp-bullet-text justified">{bullet.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
