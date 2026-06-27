import { useScrollReveal } from '../hooks/useScrollReveal';
import { doctorProfile } from '../data/content';
import SafeImage from './SafeImage';

function RevealBlock({ className, children }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className={`scroll-reveal ${className}`}>
      {children}
    </div>
  );
}

export default function Doctors() {
  const headerRef = useScrollReveal();
  const profileRef = useScrollReveal();

  return (
    <section className="section section--dark" id="doctors">
      <div className="gold-divider" />
      <div className="container">
        <div ref={headerRef} className="scroll-reveal section__header">
          <p className="section__eyebrow">Our Founder</p>
          <h2 className="section__title">
            Meet <span className="gold-text">Dr. Lavina Mohan Bhatnagar</span>
          </h2>
          <p className="section__desc">
            Founder & Chief Dental Surgeon at Golden Ratio Dentistry, Gurgaon —
            MDS, FCAM, MBA, BDS.
          </p>
        </div>

        <RevealBlock className="doctor-quote">
          <p>&ldquo;{doctorProfile.quote}&rdquo;</p>
          <cite>— {doctorProfile.name}</cite>
        </RevealBlock>

        <div className="doctor-profile scroll-reveal" ref={profileRef}>
          <div className="doctor-profile__photo-wrap">
            <SafeImage src={doctorProfile.photo} alt={doctorProfile.name} />
          </div>

          <div className="doctor-profile__content">
            <h3 className="doctor-profile__name">{doctorProfile.name}</h3>
            <p className="doctor-profile__title">{doctorProfile.title}</p>

            <ul className="doctor-profile__credentials">
              {doctorProfile.credentials.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>

            <p className="doctor-profile__intro">{doctorProfile.intro}</p>
            {doctorProfile.bio.map((para) => (
              <p key={para.slice(0, 40)} className="doctor-profile__bio">{para}</p>
            ))}
          </div>
        </div>

        <div className="doctor-blocks">
          <RevealBlock className="doctor-block">
            <h4 className="doctor-block__title">Qualifications</h4>
            <ul className="doctor-block__list">
              {doctorProfile.qualifications.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
            <h4 className="doctor-block__subtitle">Research</h4>
            <ul className="doctor-block__list doctor-block__list--muted">
              {doctorProfile.research.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </RevealBlock>

          <RevealBlock className="doctor-block">
            <h4 className="doctor-block__title">Why Patients Trust Dr. Bhatnagar</h4>
            <ul className="doctor-block__list doctor-block__list--check">
              {doctorProfile.trustPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </RevealBlock>
        </div>

        <RevealBlock className="doctor-expertise">
          <h4 className="doctor-block__title">Areas of Expertise</h4>
          <div className="doctor-expertise__tags">
            {doctorProfile.expertise.map((item) => (
              <span key={item} className="doctor-tag">{item}</span>
            ))}
          </div>
        </RevealBlock>

        <RevealBlock className="doctor-values">
          <h4 className="doctor-block__title">Core Values</h4>
          <div className="doctor-values__grid">
            {doctorProfile.coreValues.map((value) => (
              <div key={value} className="doctor-value-card">
                <span className="doctor-value-card__icon">✦</span>
                <span>{value}</span>
              </div>
            ))}
          </div>
          <p className="doctor-profile__vision">{doctorProfile.vision}</p>
        </RevealBlock>
      </div>
    </section>
  );
}
