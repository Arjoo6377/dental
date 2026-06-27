import { useScrollReveal } from '../hooks/useScrollReveal';
import { galleryImages } from '../data/content';
import SafeImage from './SafeImage';

export default function Gallery() {
  const headerRef = useScrollReveal();
  const gridRef = useScrollReveal();

  return (
    <section className="section section--charcoal" id="gallery">
      <div className="gold-divider" />
      <div className="container">
        <div ref={headerRef} className="scroll-reveal section__header">
          <p className="section__eyebrow">Our Clinic</p>
          <h2 className="section__title">
            A Calm, <span className="gold-text">Luxury Dental Experience</span>
          </h2>
          <p className="section__desc">
            Calming interiors and spacious treatment rooms designed for comfort, hygiene, and a relaxed patient experience.
          </p>
        </div>

        <div className="gallery-grid scroll-reveal" ref={gridRef}>
          {galleryImages.map((img, i) => (
            <div key={i} className={`gallery-item ${img.tall ? 'gallery-item--tall' : ''}`}>
              <SafeImage src={img.src} alt={`Clinic ambience ${i + 1}`} />
              <div className="gallery-item__overlay" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
