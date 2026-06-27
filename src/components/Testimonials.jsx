import { useScrollReveal } from '../hooks/useScrollReveal';
import { googleReviews } from '../data/content';

function Stars({ count, size = 'md' }) {
  return (
    <div className={`stars stars--${size}`} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="stars__star">★</span>
      ))}
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg className="google-reviews__logo" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

function ReviewCard({ review, index }) {
  const ref = useScrollReveal();
  return (
    <article
      ref={ref}
      className="review-card scroll-reveal"
      style={{ transitionDelay: `${index * 0.08}s` }}
    >
      <Stars count={review.rating} size="sm" />
      <blockquote className="review-card__quote">&ldquo;{review.text}&rdquo;</blockquote>
      <footer className="review-card__footer">
        <cite className="review-card__author">{review.author}</cite>
        <span className="review-card__source">Google Review</span>
      </footer>
    </article>
  );
}

export default function Testimonials() {
  const headerRef = useScrollReveal();
  const badgeRef = useScrollReveal();

  return (
    <section className="section section--cream" id="testimonials">
      <div className="gold-divider" />
      <div className="container">
        <div ref={headerRef} className="scroll-reveal section__header section__header--dark">
          <p className="section__eyebrow section__eyebrow--dark">Patient Reviews</p>
          <h2 className="section__title section__title--dark">
            Trusted by Patients <span className="gold-text">Across Gurgaon</span>
          </h2>
          <p className="section__desc section__desc--dark">
            See why families choose Golden Ratio Dentistry for cosmetic dentistry and clinical care in Gurgaon.
          </p>
        </div>

        <div ref={badgeRef} className="google-reviews scroll-reveal">
          <GoogleIcon />
          <div className="google-reviews__content">
            <div className="google-reviews__rating">
              <span className="google-reviews__score">{googleReviews.rating}</span>
              <Stars count={5} size="lg" />
            </div>
            <p className="google-reviews__meta">
              Based on <strong>{googleReviews.reviewCount}+</strong> {googleReviews.label}
            </p>
          </div>
          <a
            href={googleReviews.profileUrl}
            className="btn btn--outline-gold google-reviews__cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            View on Google
          </a>
        </div>

        <div className="reviews-grid">
          {googleReviews.featuredReviews.map((review, i) => (
            <ReviewCard key={review.author} review={review} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
