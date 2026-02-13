'use client'

import { useState } from 'react'

export default function ProfessionalBackgroundSection() {
  const [openIndex, setOpenIndex] = useState(null)

  const items = [
    {
      title: 'Education',
      description:
        'Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea.',
    },
    {
      title: 'Licensure',
      description:
        'Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea.',
    },
    {
      title: 'Certifications',
      description:
        'Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea.',
    },
  ]

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="profbg-section">
      <div className="profbg-container">
        <h3 className="profbg-heading">My Professional Background</h3>

        <ul className="profbg-accordion">
          {items.map((item, index) => (
            <li key={index} className="profbg-item">
              {index === 0 && <div className="profbg-divider" />}

              <button
                className="profbg-trigger"
                onClick={() => toggleItem(index)}
                aria-expanded={openIndex === index}
              >
                <span className="profbg-title">{item.title}</span>
                <div
                  className={`profbg-icon ${openIndex === index ? 'is-open' : ''}`}
                >
                  <div className="profbg-plus-h" />
                  <div className="profbg-plus-v" />
                </div>
              </button>

              {openIndex === index && (
                <div className="profbg-dropdown">
                  <p className="profbg-answer">{item.description}</p>
                </div>
              )}

              <div className="profbg-divider" />
            </li>
          ))}
        </ul>
      </div>

      <style jsx>{`
        .profbg-section {
          background-color: hsla(var(--lightAccent-hsl), 1);
          padding: var(--section-padding-medium) 0;
        }

        .profbg-container {
          max-width: 1500px;
          margin: 0 auto;
          padding: 0 4vw;
        }

        /* Centered heading - columns 8-19 of 24 */
        .profbg-heading {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(24px, 3vw, 40px);
          font-weight: 500;
          font-style: italic;
          line-height: 1.3;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          text-align: center;
          margin: 0 auto 40px;
          max-width: 600px;
        }

        /* Accordion - centered, columns 8-19 of 24 (~50% width) */
        .profbg-accordion {
          list-style: none;
          padding: 0;
          margin: 0 auto;
          max-width: 600px;
        }

        .profbg-item {
          position: relative;
        }

        .profbg-divider {
          height: 1px;
          background-color: hsla(95.29, 45.95%, 14.51%, 0.3);
        }

        /* Trigger - title LEFT, plus icon RIGHT */
        .profbg-trigger {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 15px 0;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
        }

        .profbg-title {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(16px, 1.5vw, 22px);
          font-weight: 600;
          line-height: 1.5;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          padding-right: 14px;
        }

        /* Plus icon - on the RIGHT, 14px */
        .profbg-icon {
          position: relative;
          width: 14px;
          height: 14px;
          flex-shrink: 0;
        }

        .profbg-plus-h {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 14px;
          height: 1px;
          background-color: hsla(95.29, 45.95%, 14.51%, 1);
        }

        .profbg-plus-v {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 1px;
          height: 14px;
          background-color: hsla(95.29, 45.95%, 14.51%, 1);
          transition: transform 0.3s ease, opacity 0.3s ease;
        }

        .is-open .profbg-plus-v {
          transform: translate(-50%, -50%) rotate(90deg);
          opacity: 0;
        }

        /* Dropdown - centered */
        .profbg-dropdown {
          padding: 0 0 30px 0;
          display: flex;
          justify-content: center;
        }

        .profbg-answer {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(14px, 1vw, 16px);
          font-weight: 400;
          line-height: 1.7;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          margin: 0;
          max-width: 300px;
          min-width: 70%;
        }
      `}</style>
    </section>
  )
}
