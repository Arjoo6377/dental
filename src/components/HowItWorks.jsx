import { useScrollReveal } from '../hooks/useScrollReveal';
import { journeySteps } from '../data/content';

function Step({ step, index }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className="journey-step scroll-reveal" style={{ transitionDelay: `${index * 0.12}s` }}>
      <div className="journey-step__number">{step.step}</div>
      <div className="journey-step__icon">{step.icon}</div>
      <h3 className="journey-step__title">{step.title}</h3>
      <p className="journey-step__desc">{step.description}</p>
    </div>
  );
}

export default function HowItWorks() {
  const headerRef = useScrollReveal();

  return (
    <section className="section section--ivory" id="journey">
      <div className="gold-divider" />
      <div className="container">
        <div ref={headerRef} className="scroll-reveal section__header section__header--dark">
          <p className="section__eyebrow section__eyebrow--dark">Your Journey</p>
          <h2 className="section__title section__title--dark">
            How to Begin <span className="gold-text">Your Journey</span>
          </h2>
          <p className="section__desc section__desc--dark">
            Your smile makeover journey starts here — four simple steps to your dream smile.
          </p>
        </div>

        <div className="journey-grid">
          <div className="journey-line" aria-hidden="true" />
          {journeySteps.map((step, i) => (
            <Step key={step.step} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
