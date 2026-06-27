import { useState, useRef, useCallback, useEffect } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { beforeAfterCases } from '../data/content';
import SafeImage from './SafeImage';

function ComparisonSlider({ before, after, label }) {
  const [position, setPosition] = useState(50);
  const [containerWidth, setContainerWidth] = useState(0);
  const containerRef = useRef(null);
  const dragging = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => setContainerWidth(el.offsetWidth);
    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const updatePosition = useCallback((clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(95, Math.max(5, x)));
  }, []);

  const onPointerDown = (e) => {
    dragging.current = true;
    updatePosition(e.clientX);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (dragging.current) updatePosition(e.clientX);
  };

  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <div className="ba-slider">
      <span className="ba-slider__label">{label}</span>
      <div
        ref={containerRef}
        className="ba-slider__container"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <SafeImage src={after} alt={`${label} after`} className="ba-slider__img ba-slider__img--after" />
        <div className="ba-slider__before-wrap" style={{ width: `${position}%` }}>
          <SafeImage
            src={before}
            alt={`${label} before`}
            className="ba-slider__img ba-slider__img--before"
            style={containerWidth ? { width: containerWidth, minWidth: containerWidth } : undefined}
          />
        </div>
        <div className="ba-slider__handle" style={{ left: `${position}%` }}>
          <span className="ba-slider__handle-line" />
          <span className="ba-slider__handle-knob">◆</span>
        </div>
        <span className="ba-slider__tag ba-slider__tag--before">Before</span>
        <span className="ba-slider__tag ba-slider__tag--after">After</span>
      </div>
    </div>
  );
}

export default function BeforeAfter() {
  const headerRef = useScrollReveal();
  const showcaseRef = useScrollReveal();
  const [active, setActive] = useState(0);
  const case_ = beforeAfterCases[active];

  return (
    <section className="section section--dark" id="transformations">
      <div className="gold-divider" />
      <div className="container">
        <div ref={headerRef} className="scroll-reveal section__header">
          <p className="section__eyebrow">Real Results</p>
          <h2 className="section__title">
            Before &amp; After <span className="gold-text">Smile Gallery</span>
          </h2>
          <p className="section__desc">
            Cosmetic dentistry transformations from our Gurgaon clinic — smile makeovers, veneers and restorative care by Dr. Bhatnagar.
          </p>
        </div>

        <div className="ba-showcase scroll-reveal" ref={showcaseRef}>
          <ComparisonSlider
            key={case_.label}
            before={case_.before}
            after={case_.after}
            label={case_.label}
          />

          <div className="ba-tabs">
            {beforeAfterCases.map((c, i) => (
              <button
                key={c.label}
                className={`ba-tab ${i === active ? 'ba-tab--active' : ''}`}
                onClick={() => setActive(i)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
