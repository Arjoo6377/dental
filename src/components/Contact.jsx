import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { clinicInfo } from '../data/content';

export default function Contact() {
  const headerRef = useScrollReveal();
  const formRef = useScrollReveal();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section section--dark" id="contact">
      <div className="gold-divider" />
      <div className="container">
        <div ref={headerRef} className="scroll-reveal section__header">
          <p className="section__eyebrow">Get In Touch</p>
          <h2 className="section__title">
            Schedule a <span className="gold-text">Consultation</span>
          </h2>
          <p className="section__desc">
            Fill out the form and our team will contact you to schedule an appointment with one of our specialists.
          </p>
        </div>

        <div className="contact-grid scroll-reveal" ref={formRef}>
          <form className="contact-form" onSubmit={handleSubmit}>
            {submitted ? (
              <div className="contact-form__success">
                <span className="contact-form__success-icon">✦</span>
                <h3>Thank You!</h3>
                <p>We will contact you within 24 hours to confirm your appointment.</p>
              </div>
            ) : (
              <>
                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" required placeholder="Your full name" />
                  </div>
                  <div className="contact-form__field">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" required placeholder="you@email.com" />
                  </div>
                </div>
                <div className="contact-form__field">
                  <label htmlFor="phone">Mobile Number</label>
                  <input type="tel" id="phone" name="phone" required placeholder="+91 XXXXX XXXXX" />
                </div>
                <div className="contact-form__field">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="4" placeholder="Tell us about your concern..." />
                </div>
                <button type="submit" className="btn btn--gold btn--glow btn--full">Submit</button>
              </>
            )}
          </form>

          <div className="contact-info">
            <div className="contact-info__card">
              <h3>Visit Us</h3>
              <p>{clinicInfo.address}</p>
              <a href={clinicInfo.mapsUrl} target="_blank" rel="noopener noreferrer" className="contact-info__link">
                Open in Google Maps →
              </a>
            </div>

            <div className="contact-info__actions">
              <a
                href={`https://wa.me/${clinicInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--gold btn--glow"
              >
                WhatsApp
              </a>
              <a href={`tel:${clinicInfo.phone.replace(/\s/g, '')}`} className="btn btn--outline-gold">
                Call Us
              </a>
            </div>

            <div className="contact-info__card">
              <h3>Email</h3>
              <a href={`mailto:${clinicInfo.email}`} className="contact-info__link">{clinicInfo.email}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
