'use client'

import { useState } from 'react'

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'Do you take insurance?',
      answer: 'Answer goes here.',
    },
    {
      question: 'What are your rates?',
      answer: 'Answer goes here.',
    },
    {
      question: 'Do you have any openings?',
      answer: 'Answer goes here.',
    },
  ]

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="faq-section">
      <div className="faq-grid">
        {/* Left - Arched Image */}
        <div className="faq-image-col">
          <div className="faq-image-mask">
            <img
              src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/3a7e28f0-28fd-47cd-9857-6c415afed795/myxa69-APKZU4NJcgs-unsplash.jpg"
              alt="Lilac flowers"
              loading="lazy"
            />
          </div>
        </div>

        {/* Right - FAQ Heading + Accordion */}
        <div className="faq-content">
          <h2 className="faq-heading">FAQs</h2>

          <ul className="accordion">
            {faqs.map((faq, index) => (
              <li key={index} className="accordion-item">
                {/* Top divider for first item */}
                {index === 0 && <div className="accordion-divider" />}

                <button
                  className="accordion-trigger"
                  onClick={() => toggleItem(index)}
                  aria-expanded={openIndex === index}
                >
                  <div
                    className={`accordion-icon ${openIndex === index ? 'is-open' : ''}`}
                  >
                    <div className="plus-h" />
                    <div className="plus-v" />
                  </div>
                  <span className="accordion-title">{faq.question}</span>
                </button>

                {openIndex === index && (
                  <div className="accordion-dropdown">
                    <p className="accordion-answer">{faq.answer}</p>
                  </div>
                )}

                <div className="accordion-divider" />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style jsx>{`
        .faq-section {
          background-color: hsla(var(--white-hsl), 1);
          padding: var(--section-padding-medium) 0;
        }

        .faq-grid {
          max-width: 1500px;
          margin: 0 auto;
          padding: 0 4vw;
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
        }

        @media (min-width: 768px) {
          .faq-grid {
            grid-template-columns: 36% 1fr;
            gap: 60px;
            align-items: center;
          }
        }

        /* Left - Arched image, wider and fills height */
        .faq-image-col {
          display: flex;
          justify-content: center;
        }

        .faq-image-mask {
          width: 100%;
          height: 0;
          padding-bottom: 130%;
          position: relative;
          overflow: hidden;
          border-radius: 50% 50% 0 0 / 33% 33% 0 0;
        }

        .faq-image-mask img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 50%;
          display: block;
        }

        /* Right - Content vertically centered */
        .faq-content {
          padding: 20px 0;
        }

        @media (min-width: 768px) {
          .faq-content {
            padding: 20px 20px 20px 0;
          }
        }

        .faq-heading {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(36px, 4.5vw, 60px);
          font-weight: 500;
          line-height: 1.1;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          margin: 0 0 40px 0;
        }

        /* Accordion */
        .accordion {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .accordion-item {
          position: relative;
        }

        .accordion-divider {
          height: 1px;
          background-color: hsla(95.29, 45.95%, 14.51%, 0.3);
        }

        .accordion-trigger {
          display: flex;
          align-items: center;
          width: 100%;
          padding: 18px 0;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
          gap: 0;
        }

        /* Plus icon on the LEFT */
        .accordion-icon {
          position: relative;
          width: 30px;
          height: 30px;
          flex-shrink: 0;
        }

        .plus-h {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 24px;
          height: 1px;
          background-color: hsla(95.29, 45.95%, 14.51%, 1);
        }

        .plus-v {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 1px;
          height: 24px;
          background-color: hsla(95.29, 45.95%, 14.51%, 1);
          transition: transform 0.3s ease, opacity 0.3s ease;
        }

        .is-open .plus-v {
          transform: translate(-50%, -50%) rotate(90deg);
          opacity: 0;
        }

        .accordion-title {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(18px, 2vw, 28px);
          font-weight: 400;
          line-height: 1.5;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          padding-left: 14px;
        }

        .accordion-dropdown {
          padding: 0 0 30px 44px;
        }

        .accordion-answer {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(14px, 1vw, 16px);
          font-weight: 400;
          line-height: 1.7;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          margin: 0;
        }
      `}</style>
    </section>
  )
}
