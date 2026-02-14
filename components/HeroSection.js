'use client'

import { Parallax } from 'react-scroll-parallax'

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-grid">
        {/* Left - Arched Image, flush to left edge */}
        <div className="hero-image-col">
          <div className="hero-image-mask">
            <Parallax speed={-8} className="parallax-container">
              <img
                src="https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/08197a74-c045-4a19-a7c9-0f85c1032bc4/daiga-ellaby-M2P08N9zi2k-unsplash.jpg"
                alt="Lilac flowers in bloom"
                loading="eager"
              />
            </Parallax>
          </div>
        </div>

        {/* Right - Text Content */}
        <div className="hero-content">
          <h1 className="hero-heading">
            Live your life <br />
            in full bloom
          </h1>

          <p className="hero-subtitle">
            Therapy for Adults in Minneapolis, MN.
          </p>

          <div className="hero-button-wrap">
            <a href="/contact" className="hero-button">
              CONNECT WITH ME&nbsp;&nbsp;{'\u2192'}
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-section {
          background-color: hsla(var(--white-hsl), 1);
          padding-top: 70px;
          min-height: 100vh;
        }

        .hero-grid {
          display: flex;
          flex-direction: column;
          min-height: calc(100vh - 70px);
        }

        @media (min-width: 768px) {
          .hero-grid {
            flex-direction: row;
            align-items: stretch;
          }
        }

        /* Left column - Image with some left padding */
        .hero-image-col {
          position: relative;
          width: 100%;
          min-height: 400px;
          padding: 20px 20px 0 4vw;
        }

        @media (min-width: 768px) {
          .hero-image-col {
            width: 42%;
            min-height: auto;
            padding: 20px 0 0 4vw;
          }
        }

        .hero-image-mask {
          width: 100%;
          height: 100%;
          overflow: hidden;
          border-radius: 50% 50% 0 0 / 33% 33% 0 0;
        }

        .hero-image-mask :global(.parallax-container) {
          width: 100%;
          height: 100%;
        }

        .hero-image-mask img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 50%;
        }

        /* Right column - Content */
        .hero-content {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 50px 6vw;
          flex: 1;
        }

        @media (min-width: 768px) {
          .hero-content {
            width: 58%;
            padding: 60px 6vw;
          }
        }

        .hero-heading {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(40px, 5.5vw, 80px);
          font-weight: 500;
          font-style: italic;
          line-height: 1.05;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          text-align: center;
          margin: 0 0 24px 0;
        }

        .hero-subtitle {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(16px, 1.3vw, 19px);
          font-weight: 400;
          line-height: 1.6;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          text-align: center;
          margin: 0 0 36px 0;
        }

        .hero-button-wrap {
          display: flex;
          justify-content: center;
        }

        .hero-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: 'Gopher', sans-serif;
          font-size: 12px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          background: transparent;
          text-decoration: none;
          border: 1px solid hsla(95.29, 45.95%, 14.51%, 1);
          padding: 18px 36px;
          transition: all 0.3s cubic-bezier(0.22, 0.61, 0.36, 1);
          font-weight: 500;
        }

        .hero-button:hover {
          background-color: hsla(95.29, 45.95%, 14.51%, 1);
          color: hsla(30, 55.56%, 96.47%, 1);
        }

        .hero-button:active {
          transform: scale(0.96);
          transition: transform 0.1s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
      `}</style>
    </section>
  )
}
