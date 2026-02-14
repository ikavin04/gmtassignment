'use client'

import { useAppear } from '@/hooks/useAppear'

export default function AboutSection() {
  const { ref: headingRef, isVisible: headingVisible } = useAppear({ delay: 0 })
  const { ref: textRef, isVisible: textVisible } = useAppear({ delay: 100 })
  const { ref: buttonRef, isVisible: buttonVisible } = useAppear({ delay: 200 })
  const { ref: archRef, isVisible: archVisible } = useAppear({ delay: 150 })
  const { ref: circleRef, isVisible: circleVisible } = useAppear({ delay: 250 })

  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-grid">
          {/* Left side - Content */}
          <div className="about-content">
            <h2 
              ref={headingRef}
              className={`about-heading ${headingVisible ? 'appear-visible' : 'appear-hidden'}`}
            >
              Hi, I{'\u2019'}m Lilac.
            </h2>

            <p 
              ref={textRef}
              className={`about-text ${textVisible ? 'appear-visible' : 'appear-hidden'}`}
            >
              I{'\u2019'}m committed to providing a safe and supportive
              environment where we can explore your thoughts, feelings, and
              behaviors. With empathy and guidance, we{'\u2019'}ll work together
              to navigate the challenges life throws your way.
            </p>

            <div 
              ref={buttonRef}
              className={`about-button-wrap ${buttonVisible ? 'appear-visible' : 'appear-hidden'}`}
            >
              <a href="/contact" className="about-button">
                LET{'\u2019'}S CHAT&nbsp;&nbsp;{'\u2192'}
              </a>
            </div>
          </div>

          {/* Right side - Images */}
          <div className="about-images">
            {/* Arch-shaped image - using CSS border-radius */}
            <div 
              ref={archRef}
              className={`about-arch-image ${archVisible ? 'appear-visible' : 'appear-hidden'}`}
            >
              <img
                src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/9a77a6f2-1c50-4582-a5c1-5ec0dc2e94e8/daiga-ellaby-Ct6LBZHaOSc-unsplash.jpg"
                alt="Woman holding bouquet of lilac flowers"
                loading="lazy"
              />
            </div>

            {/* Circle image - white lilac flowers */}
            <div 
              ref={circleRef}
              className={`about-circle-image ${circleVisible ? 'appear-visible' : 'appear-hidden'}`}
            >
              <img
                src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/9f889e1b-ba2b-4a6d-92e9-767dd3db67ae/lilac+template+white+lilac.jpeg"
                alt="White lilac flowers closeup"
                loading="lazy"
              />
            </div>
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

        .about-section {
          background-color: hsl(30, 55.56%, 96.47%);
          padding: var(--section-padding-medium) 0;
          overflow: hidden;
        }

        .about-container {
          max-width: 1500px;
          margin: 0 auto;
          padding: 0 4vw;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
          align-items: center;
        }

        @media (min-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr 1fr;
            gap: 20px;
          }
        }

        /* Content - left side */
        .about-content {
          order: 2;
          padding: 20px 0;
        }

        @media (min-width: 768px) {
          .about-content {
            order: 1;
            padding: 40px 20px 40px 0;
          }
        }

        .about-heading {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(36px, 4vw, 54px);
          font-weight: 500;
          font-style: italic;
          line-height: 1.15;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          margin: 0 0 24px 0;
        }

        .about-text {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(16px, 1.2vw, 18px);
          font-weight: 400;
          line-height: 1.7;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          margin: 0 0 40px 0;
        }

        /* Button - LEFT-aligned, bordered outline */
        .about-button-wrap {
          display: flex;
          justify-content: flex-start;
        }

        .about-button {
          display: inline-flex;
          align-items: center;
          font-family: 'Gopher', sans-serif;
          font-size: 12px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          text-decoration: none;
          border: 1px solid hsla(95.29, 45.95%, 14.51%, 1);
          padding: 18px 32px;
          transition: all 0.3s cubic-bezier(0.22, 0.61, 0.36, 1);
          font-weight: 500;
          background: transparent;
        }

        .about-button:hover {
          background-color: hsla(95.29, 45.95%, 14.51%, 1);
          color: hsla(30, 55.56%, 96.47%, 1);
        }

        .about-button:active {
          transform: scale(0.96);
          transition: transform 0.1s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        /* Images container - pushed to the right */
        .about-images {
          order: 1;
          position: relative;
          display: flex;
          justify-content: center;
          min-height: 400px;
          padding-right: 20px;
        }

        @media (min-width: 768px) {
          .about-images {
            order: 2;
            justify-content: flex-end;
            min-height: 560px;
            padding-right: 60px;
          }
        }

        /* Arch image - CSS border-radius for arch shape */
        .about-arch-image {
          position: relative;
          width: 90%;
          max-width: 380px;
          height: 0;
          padding-bottom: 130%;
          overflow: hidden;
          border-radius: 50% 50% 0 0 / 33% 33% 0 0;
        }

        .about-arch-image img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 50%;
          display: block;
        }

        /* Circle image - large, overlapping bottom-right */
        .about-circle-image {
          position: absolute;
          bottom: -20px;
          right: -40px;
          width: 200px;
          height: 200px;
          border-radius: 50%;
          overflow: hidden;
        }

        @media (min-width: 768px) {
          .about-circle-image {
            right: 0px;
            bottom: -30px;
            width: 240px;
            height: 240px;
          }
        }

        .about-circle-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 50%;
        }
      `}</style>
    </section>
  )
}
