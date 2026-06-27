import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { faqs } from '../data/content';

function FAQItem({ item, isOpen, onToggle }) {
  return (
    <div className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
      <button className="faq-item__question" onClick={onToggle} aria-expanded={isOpen}>
        <span className="faq-item__icon">{isOpen ? '−' : '+'}</span>
        <span>{item.question}</span>
      </button>
      <div className="faq-item__answer">
        <p>{item.answer}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const headerRef = useScrollReveal();
  const listRef = useScrollReveal();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section section--charcoal" id="faq">
      <div className="gold-divider" />
      <div className="container">
        <div ref={headerRef} className="scroll-reveal section__header">
          <p className="section__eyebrow">Questions</p>
          <h2 className="section__title">
            Frequently Asked <span className="gold-text">Questions</span>
          </h2>
        </div>

        <div className="faq-list scroll-reveal" ref={listRef}>
          {faqs.map((item, i) => (
            <FAQItem
              key={item.question}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
