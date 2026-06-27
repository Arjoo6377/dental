import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { servicesDetailed } from '../data/content';

function ServiceAccordionItem({ service, isOpen, onToggle }) {
  return (
    <div className={`service-accordion ${isOpen ? 'service-accordion--open' : ''}`}>
      <button className="service-accordion__header" onClick={onToggle} aria-expanded={isOpen}>
        <span className="service-accordion__icon">{isOpen ? '−' : '+'}</span>
        <span className="service-accordion__title">{service.title}</span>
        <span className="service-accordion__keyword">{service.keyword}</span>
      </button>
      <div className="service-accordion__body">
        <p className="service-accordion__desc">{service.longDescription}</p>
        <ul className="service-accordion__benefits">
          {service.benefits.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <div className="service-accordion__faqs">
          <h4>Common Questions</h4>
          {service.faqs.map((faq) => (
            <details key={faq.question} className="service-faq">
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
        <a href="#contact" className="btn btn--gold btn--glow service-accordion__cta">
          Book {service.shortTitle} in Gurgaon
        </a>
      </div>
    </div>
  );
}

export default function ServiceDetails() {
  const ref = useScrollReveal();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section section--cream service-details" id="treatments">
      <div className="gold-divider" />
      <div className="container">
        <div ref={ref} className="scroll-reveal section__header section__header--dark">
          <p className="section__eyebrow section__eyebrow--dark">Treatment Guide</p>
          <h2 className="section__title section__title--dark">
            Cosmetic &amp; Clinical Dentistry <span className="gold-text">in Gurgaon</span>
          </h2>
          <p className="section__desc section__desc--dark">
            Detailed information on every treatment at our Gurgaon clinic — expand each service for FAQs and what to expect.
          </p>
        </div>

        <div className="service-accordion-list">
          {servicesDetailed.map((service, i) => (
            <ServiceAccordionItem
              key={service.id}
              service={service}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
