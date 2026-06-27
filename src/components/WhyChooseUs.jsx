import { useScrollReveal } from '../hooks/useScrollReveal';
import { whyChooseUs, brand } from '../data/content';

function WhyCard({ item, index }) {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className="why-card scroll-reveal"
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="why-card__icon">{item.icon}</div>
      <h3 className="why-card__title">{item.title}</h3>
      <p className="why-card__desc">{item.description}</p>
    </div>
  );
}

export default function WhyChooseUs() {
  const ref = useScrollReveal();

  return (
    <section className="section section--dark" id="about">
      <div className="gold-divider" />
      <div className="container">
        <div ref={ref} className="scroll-reveal section__header">
          <p className="section__eyebrow">Why Choose Us</p>
          <h2 className="section__title">
            Why Choose <span className="gold-text">{brand.name} {brand.suffix}?</span>
          </h2>
          <p className="section__desc">
            Patient-centric, evidence-based dental care in Gurgaon —
            combining clinical excellence with aesthetic artistry and compassionate care.
          </p>
        </div>

        <div className="why-grid">
          {whyChooseUs.map((item, i) => (
            <WhyCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
