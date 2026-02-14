'use client'

import { useAppear } from '@/hooks/useAppear'

export default function NotAloneSection() {
  const challenges = [
    'Persistent feelings of sadness or hopelessness',
    'Trouble focusing or making decisions',
    'Difficulty maintaining relationships',
    'Feeling constantly exhausted or unmotivated',
    'A pervasive sense of being overwhelmed',
  ]

  const { ref: headingRef, isVisible: headingVisible } = useAppear({ delay: 0 })
  const { ref: subtitleRef, isVisible: subtitleVisible } = useAppear({ delay: 100 })
  const { ref: listRef, isVisible: listVisible } = useAppear({ delay: 150 })
  const { ref: closingRef, isVisible: closingVisible } = useAppear({ delay: 400 })
  const { ref: buttonRef, isVisible: buttonVisible } = useAppear({ delay: 500 })

  return (
    <section className="notalone-section">
      {/* Main two-column area */}
      <div className="notalone-columns">
        {/* Left - Image */}
        <div className="notalone-image">
          <img
            src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/a77b422e-33ac-47b2-825f-293d33884041/valeriia-miller-5jR4rAMs5tk-unsplash+%281%29.jpg"
            alt="Woman looking up peacefully"
            loading="lazy"
          />
        </div>

        {/* Right - Content */}
        <div className="notalone-content">
          <div className="notalone-text-area">
            <h2 
              ref={headingRef}
              className={`notalone-heading ${headingVisible ? 'appear-visible' : 'appear-hidden'}`}
            >
              You don{'\u2019'}t have to do this all <em>alone</em>.
            </h2>

            <p 
              ref={subtitleRef}
              className={`notalone-subtitle ${subtitleVisible ? 'appear-visible' : 'appear-hidden'}`}
            >
              If you are facing any of these, there{'\u2019'}s hope:
            </p>

            <ul 
              ref={listRef}
              className="notalone-list"
            >
              {challenges.map((item, index) => (
                <li 
                  key={index}
                  className={listVisible ? 'appear-visible' : 'appear-hidden'}
                  style={{ transitionDelay: `${200 + index * 80}ms` }}
                >
                  <p>{item}</p>
                </li>
              ))}
            </ul>

            <p 
              ref={closingRef}
              className={`notalone-closing ${closingVisible ? 'appear-visible' : 'appear-hidden'}`}
            >
              With empathy and guidance, we{'\u2019'}ll work together to
              navigate the challenges life throws your way.
            </p>
          </div>

          {/* Button bar at bottom of right column */}
          <div 
            ref={buttonRef}
            className={`notalone-button-bar ${buttonVisible ? 'appear-visible' : 'appear-hidden'}`}
          >
            <a href="/contact" className="notalone-button">
              Work with me
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .appear-hidden {
          opacity: 0;
          transform: translateY(30px);
        }

        .appear-visible {
          opacity: 1;
          transform: translateY(0);
          transition: opacity 0.8s cubic-bezier(0.22, 0.61, 0.36, 1),
                      transform 0.8s cubic-bezier(0.22, 0.61, 0.36, 1);
        }

        .notalone-section {
          background-color: hsla(var(--safeLightAccent-hsl), 1);
        }

        /* Two-column layout - FULL VIEWPORT HEIGHT */
        .notalone-columns {
          display: grid;
          grid-template-columns: 1fr;
          min-height: 100vh;
        }

        @media (min-width: 768px) {
          .notalone-columns {
            grid-template-columns: 1fr 1fr;
          }
        }

        /* Image - fills full height */
        .notalone-image {
          position: relative;
          min-height: 450px;
          overflow: hidden;
        }

        .notalone-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 50%;
          position: absolute;
          top: 0;
          left: 0;
        }

        /* Content - fills full height, button at bottom */
        .notalone-content {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .notalone-text-area {
          padding: 50px 6vw;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        @media (min-width: 768px) {
          .notalone-text-area {
            padding: 80px 60px 40px 50px;
          }
        }

        .notalone-heading {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(32px, 4vw, 54px);
          font-weight: 500;
          line-height: 1.1;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          margin: 0 0 28px 0;
        }

        .notalone-heading em {
          font-style: italic;
        }

        .notalone-subtitle {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(16px, 1.2vw, 19px);
          font-weight: 600;
          line-height: 1.6;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          margin: 0 0 24px 0;
        }

        .notalone-list {
          list-style: disc;
          padding-left: 22px;
          margin: 0 0 32px 0;
        }

        .notalone-list li {
          margin-bottom: 12px;
        }

        .notalone-list li p {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(15px, 1.1vw, 18px);
          font-weight: 400;
          line-height: 1.6;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          margin: 0;
        }

        .notalone-closing {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(15px, 1.1vw, 18px);
          font-weight: 400;
          line-height: 1.7;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          margin: 0;
        }

        /* Button bar - stretched at bottom of right column */
        .notalone-button-bar {
          border-top: 1px solid hsla(95.29, 45.95%, 14.51%, 1);
        }

        .notalone-button {
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Gopher', sans-serif;
          font-size: 12px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          text-decoration: none;
          padding: 24px 32px;
          transition: all 0.6s cubic-bezier(0.22, 0.61, 0.36, 1);
          width: 100%;
          box-sizing: border-box;
          text-align: center;
          font-weight: 500;
        }

        .notalone-button::after {
          content: '→';
          padding-left: 5px;
        }

        .notalone-button:hover {
          opacity: 0.5;
        }

        .notalone-button:active {
          transform: scale(0.96);
          transition: transform 0.1s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
      `}</style>
    </section>
  )
}
