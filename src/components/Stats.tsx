import { STATS_DATA, StatItem } from '../data/resume';
import { useCountUp } from '../hooks/useCountUp';

function StatCell({ stat }: { stat: StatItem }) {
  const countRef = useCountUp(stat.target, 1200, stat.decimals);
  const gradClass = stat.gradient === 'blue' ? 'text-grad-blue' : 'text-grad-red';

  return (
    <div className="stat-cell">
      <div className={`stat-number ${gradClass}`}>
        <span ref={countRef}>{stat.decimals > 0 ? '0.0' : '0'}</span>
        {stat.suffix}
      </div>
      <p className="stat-label">{stat.label}</p>
    </div>
  );
}

export function Stats() {
  return (
    <section aria-label="Key achievements and metrics" className="stats-grid">
      {STATS_DATA.map((stat) => (
        <StatCell key={stat.label} stat={stat} />
      ))}
    </section>
  );
}
