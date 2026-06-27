import { useScrollReveal } from '../hooks/useScrollReveal';
import { services } from '../data/content';
import SafeImage from './SafeImage';

function ServiceCard({ service, index }) {
  const ref = useScrollReveal();
  return (
    <article
      ref={ref}
      className="service-card scroll-reveal"
      style={{ transitionDelay: `${index * 0.08}s` }}
    >
      <div className="service-card__image-wrap">
        <SafeImage src={service.image} alt={service.title} />
      </div>
      <div className="service-card__body">
        <h3 className="service-card__title">{service.title}</h3>
        <p className="service-card__desc">{service.description}</p>
        <a href="#treatments" className="service-card__link">
          Learn more <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  );
}

export default function Services() {
  const ref = useScrollReveal();

  return (
    <section className="section section--ivory" id="services">
      <div className="gold-divider" />
      <div className="container">
        <div ref={ref} className="scroll-reveal section__header">
          <p className="section__eyebrow">Our Expertise</p>
          <h2 className="section__title">
            Dental Treatments <span className="gold-text">in Gurgaon</span>
          </h2>
          <p className="section__desc section__desc--dark">
            From root canal treatment to cosmetic dentistry — precise, painless care at our Gurgaon clinic.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
