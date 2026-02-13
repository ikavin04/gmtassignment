'use client'

export default function FulfillingLifeSection() {
  return (
    <section className="fulfilling-section">
      <div className="fulfilling-grid">
        {/* Image block - appears first on mobile (top), right side on desktop */}
        <div className="fulfilling-image-block">
          <img
            src="https://images.unsplash.com/photo-1599751449128-eb7249c3d6b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            alt="Coffee cup, journal, lilac flowers on green fabric with hat"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>

        {/* Text content block - below image on mobile, left side on desktop */}
        <div className="fulfilling-text-block">
          <h2
            style={{
              fontFamily: 'Gopher, sans-serif',
              fontSize: 'clamp(32px, 4vw, 48px)',
              fontWeight: 500,
              lineHeight: 1.15,
              color: 'rgb(34, 54, 20)',
              marginBottom: '40px',
            }}
          >
            Live a fulfilling life.
          </h2>

          <p
            style={{
              fontFamily: 'Gopher, sans-serif',
              fontSize: '18.231px',
              fontWeight: 400,
              lineHeight: '29.17px',
              color: 'rgb(34, 54, 20)',
              marginBottom: '24px',
            }}
          >
            Life can be challenging—especially when you&apos;re trying to balance your personal and professional life.
          </p>

          <p
            style={{
              fontFamily: 'Gopher, sans-serif',
              fontSize: '18.231px',
              fontWeight: 400,
              lineHeight: '29.17px',
              color: 'rgb(34, 54, 20)',
            }}
          >
            It&apos;s easy to feel like you&apos;re alone in facing these challenges, but I want you to know that I&apos;m here to help.
          </p>
        </div>

        {/* GET IN TOUCH button bar */}
        <div className="fulfilling-cta-block">
          <a
            href="/contact"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'Gopher, sans-serif',
              fontSize: '12px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: '#2d3319',
              textDecoration: 'none',
              transition: 'opacity 0.3s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.6')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
          >
            GET IN TOUCH
            <span style={{ fontSize: '14px' }}>→</span>
          </a>
        </div>
      </div>

      <style jsx>{`
        .fulfilling-section {
          background-color: hsla(30, 55.56%, 96.47%, 1);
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
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 28px 6vw;
            border-top: 1px solid #c8c3b8;
          }
        }

        /* ===== Desktop Layout (>= 768px) ===== */
        @media (min-width: 768px) {
          .fulfilling-grid {
            --grid-gutter: calc(4vw - 0px);
            --cell-max-width: calc((min(1500px, 100vw - 8vw) - (0px * 23)) / 24);
            --row-height-scaling-factor: 0.0215;
            --container-width: min(1500px, calc(100vw - 8vw));

            grid-template-rows: repeat(17, minmax(calc(var(--container-width) * var(--row-height-scaling-factor)), auto));
            grid-template-columns:
              minmax(var(--grid-gutter), 1fr)
              repeat(24, minmax(0, var(--cell-max-width)))
              minmax(var(--grid-gutter), 1fr);
          }

          .fulfilling-image-block {
            grid-area: 1 / 14 / 18 / 27;
            z-index: 1;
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
            display: flex;
            justify-content: center;
            align-items: center;
            border-top: 1px solid #c8c3b8;
          }
        }
      `}</style>
    </section>
  )
}
