import { useState } from 'react';
import { useInView } from '../../hooks/useInView';
import './FAQ.css';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is kitchen extraction cleaning?',
    answer:
      'Kitchen extraction cleaning is the specialist removal of accumulated grease, carbon deposits, and airborne contaminants from commercial kitchen canopies, baffle filters, plenums, risers, ductwork, and extraction fans to reduce fire risk and maintain airflow hygiene.',
  },
  {
    question: 'How often should a commercial kitchen extraction system be cleaned?',
    answer:
      'Cleaning frequency depends on cooking volume and daily operating hours. Under TR19 Grease guidance, heavy-use kitchens typically require cleaning every 3 months, moderate-use kitchens every 6 months, and light-use kitchens at least once every 12 months.',
  },
  {
    question: 'What is TR19 Grease?',
    answer:
      'TR19 Grease is the UK industry specification issued by BESA for the fire risk management of grease accumulation within kitchen extraction systems, setting measurable cleanliness standards and cleaning intervals.',
  },
  {
    question: 'Why is commercial kitchen duct cleaning important?',
    answer:
      'Regular commercial duct cleaning removes flammable grease buildup inside concealed ductwork, reduces fire hazards, supports insurance and hygiene compliance, improves kitchen air quality, and keeps extraction fans operating efficiently.',
  },
  {
    question: 'What happens if grease builds up inside extraction ducts?',
    answer:
      'Excessive grease buildup inside extraction ducts creates a serious fire hazard where a kitchen flare-up can ignite concealed deposits and spread rapidly through the building, while also restricting airflow, straining motors, and causing unpleasant odours.',
  },
  {
    question: 'Which businesses require kitchen extraction cleaning?',
    answer:
      'Any UK premises operating a commercial kitchen or extraction system requires regular cleaning, including restaurants, pubs, hotels, catering venues, hospitals and healthcare facilities, schools, and food manufacturing sites.',
  },
  {
    question: 'How does professional canopy cleaning work?',
    answer:
      'Specialists isolate and protect surrounding kitchen surfaces, remove and degrease canopy filters, apply commercial-grade degreasers to the canopy hood and plenum, clean accessible risers and ductwork, inspect fire dampers where fitted, and polish stainless steel surfaces.',
  },
];

export default function FAQ() {
  const { ref: sectionRef, isInView } = useInView({ threshold: 0.08 });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="faq-section" aria-label="Frequently Asked Questions" ref={sectionRef}>
      <div className="faq-container">
        <div className="faq-layout">
          <div className={`faq-intro anim-reveal ${isInView ? 'is-visible' : ''}`}>
            <div className="faq-label">
              <span className="faq-label-line" aria-hidden="true" />
              FREQUENTLY ASKED QUESTIONS
            </div>
            <h2 className="faq-title">
              EXTRACTION &amp; <span className="text-lime">TR19 GREASE</span> ANSWERS.
            </h2>
            <p className="faq-desc">
              Practical guidance on commercial kitchen extraction cleaning, ductwork hygiene, fire risk reduction, and TR19 Grease compliance across Bedford, London, and the wider UK.
            </p>
            <a href="#contact" className="faq-cta-link">
              REQUEST A COMPLIANCE QUOTE <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className={`faq-list anim-reveal delay-200 ${isInView ? 'is-visible' : ''}`}>
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-answer-${idx}`;
              const btnId = `faq-question-${idx}`;
              return (
                <div key={item.question} className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
                  <h3 className="faq-item__heading">
                    <button
                      id={btnId}
                      type="button"
                      className="faq-item__trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(idx)}
                    >
                      <span className="faq-item__num">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="faq-item__question">{item.question}</span>
                      <span className="faq-item__icon" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="faq-item__panel"
                    hidden={!isOpen}
                  >
                    <p className="faq-item__answer">{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
