'use client'

export default function FulfillingLifeSection() {
  return (
    <section className="fulfilling-section">
      <div className="fulfilling-grid">
        {/* Image block - appears first on mobile (top), right side on desktop */}
        <div className="fulfilling-image-block">
          <img
            src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/87fa2310-36df-4a24-a9e9-1b74df73f150/tanya-trukyr-ornZV1YJNNo-unsplash.jpg"
            alt="Lilac flowers close up"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 50%',
              display: 'block',
            }}
            loading="lazy"
          />
        </div>

        {/* Text content block - below image on mobile, left side on desktop */}
        <div className="fulfilling-text-block">
          <h2 className="fulfilling-heading">Live a fulfilling life.</h2>

          <p className="fulfilling-body">
            Life can be challenging{'\u2014'}especially when you{'\u2019'}re
            trying to balance your personal and professional life.
          </p>

          <p className="fulfilling-body">
            It{'\u2019'}s easy to feel like you{'\u2019'}re alone in facing
            these challenges, but I want you to know that I{'\u2019'}m here to
            help.
          </p>
        </div>

        {/* GET IN TOUCH button bar - secondary stretched */}
        <div className="fulfilling-cta-block">
          <a href="/contact" className="fulfilling-cta-button">
            Get in touch
          </a>
        </div>
      </div>

      <style jsx>{`
        .fulfilling-section {
          background-color: hsl(30, 55.56%, 96.47%);
        }

        .fulfilling-grid {
          display: grid;
          position: relative;
          row-gap: 11px;
          column-gap: 0px;
          overflow-x: clip;
        }

        /* ===== Mobile Layout (< 768px) ===== */
        @media (max-width: 767px) {
          .fulfilling-grid {
            grid-template-rows: auto auto auto;
            grid-template-columns: 1fr;
          }

          .fulfilling-image-block {
            grid-area: 1 / 1 / 2 / 2;
            min-height: 350px;
          }

          .fulfilling-text-block {
            grid-area: 2 / 1 / 3 / 2;
            padding: 40px 6vw;
          }

          .fulfilling-cta-block {
            grid-area: 3 / 1 / 4 / 2;
          }
        }

        /* ===== Desktop Layout (>= 768px) ===== */
        @media (min-width: 768px) {
          .fulfilling-grid {
            --grid-gutter: calc(var(--sqs-site-gutter, 4vw) - 0px);
            --cell-max-width: calc(
              (var(--sqs-site-max-width, 1500px) - (0px * 23)) / 24
            );
            --row-height-scaling-factor: 0.0215;
            --container-width: min(var(--sqs-site-max-width, 1500px), calc(100vw - var(--sqs-site-gutter, 4vw) * 2));

            grid-template-rows: repeat(
              17,
              minmax(
                calc(
                  var(--container-width) * var(--row-height-scaling-factor)
                ),
                auto
              )
            );
            grid-template-columns:
              minmax(var(--grid-gutter), 1fr)
              repeat(24, minmax(0, var(--cell-max-width)))
              minmax(var(--grid-gutter), 1fr);
          }

          .fulfilling-image-block {
            grid-area: 1 / 14 / 18 / 27;
            z-index: 1;
            max-height: calc(100vh - 70px);
          }

          .fulfilling-text-block {
            grid-area: 6 / 2 / 13 / 13;
            z-index: 2;
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: 0 60px;
          }

          .fulfilling-cta-block {
            grid-area: 16 / 1 / 18 / 14;
            z-index: 3;
          }
        }

        .fulfilling-heading {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(32px, 4vw, 48px);
          font-weight: 500;
          line-height: 1.15;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          margin: 0 0 40px 0;
        }

        .fulfilling-body {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(16px, 1.2vw, 18px);
          font-weight: 400;
          line-height: 1.6;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          margin: 0 0 16px 0;
        }

        .fulfilling-body:last-child {
          margin-bottom: 0;
        }

        .fulfilling-cta-block {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .fulfilling-cta-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          font-family: 'Gopher', sans-serif;
          font-size: 12px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          text-decoration: none;
          border-top: 1px solid hsla(95.29, 45.95%, 14.51%, 1);
          padding: 24px 32px;
          transition: all 1s ease;
          font-weight: 500;
        }

        .fulfilling-cta-button::after {
          content: '→';
          padding-left: 5px;
        }

        .fulfilling-cta-button:hover {
          opacity: 0.5;
        }
      `}</style>
    </section>
  )
}
