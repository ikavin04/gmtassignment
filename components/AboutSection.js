'use client'

export default function AboutSection() {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-grid">
          {/* Left side - Content */}
          <div className="about-content">
            <h2 className="about-heading">
              Hi, I{'\u2019'}m Lilac.
            </h2>

            <p className="about-text">
              I{'\u2019'}m committed to providing a safe and supportive
              environment where we can explore your thoughts, feelings, and
              behaviors. With empathy and guidance, we{'\u2019'}ll work together
              to navigate the challenges life throws your way.
            </p>

            <div className="about-button-wrap">
              <a href="/contact" className="about-button">
                LET{'\u2019'}S CHAT&nbsp;&nbsp;{'\u2192'}
              </a>
            </div>
          </div>

          {/* Right side - Images */}
          <div className="about-images">
            {/* Arch-shaped image - using CSS border-radius */}
            <div className="about-arch-image">
              <img
                src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/9a77a6f2-1c50-4582-a5c1-5ec0dc2e94e8/daiga-ellaby-Ct6LBZHaOSc-unsplash.jpg"
                alt="Woman holding bouquet of lilac flowers"
                loading="lazy"
              />
            </div>

            {/* Circle image - white lilac flowers */}
            <div className="about-circle-image">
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
        .about-section {
          background-color: hsla(var(--white-hsl), 1);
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
          transition: all 0.3s ease;
          font-weight: 500;
          background: transparent;
        }

        .about-button:hover {
          background-color: hsla(95.29, 45.95%, 14.51%, 1);
          color: hsla(30, 55.56%, 96.47%, 1);
        }

        /* Images container - pushed to the right */
        .about-images {
          order: 1;
          position: relative;
          display: flex;
          justify-content: center;
          min-height: 400px;
        }

        @media (min-width: 768px) {
          .about-images {
            order: 2;
            justify-content: flex-end;
            min-height: 560px;
          }
        }

        /* Arch image - CSS border-radius for arch shape */
        .about-arch-image {
          position: relative;
          width: 80%;
          max-width: 420px;
          height: 0;
          padding-bottom: 120%;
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
          bottom: 0;
          right: -30px;
          width: 220px;
          height: 220px;
          border-radius: 50%;
          overflow: hidden;
        }

        @media (min-width: 768px) {
          .about-circle-image {
            right: -50px;
            bottom: -10px;
            width: 250px;
            height: 250px;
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
