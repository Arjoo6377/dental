import { trustStats } from '../data/content';

export default function TrustBadges() {
  const items = [...trustStats, ...trustStats];

  return (
    <section className="trust-strip" aria-label="Clinic statistics">
      <div className="trust-strip__track">
        {items.map((stat, i) => (
          <div key={i} className="trust-strip__item">
            <span className="trust-strip__icon">{stat.icon}</span>
            <span className="trust-strip__value">{stat.value}</span>
            <span className="trust-strip__label">{stat.label}</span>
            <span className="trust-strip__divider">|</span>
          </div>
        ))}
      </div>
    </section>
  );
}
