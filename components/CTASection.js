'use client'

export default function CTASection() {
  return (
    <section className="cta-section">
      <div className="cta-container">
        <h3 className="cta-heading">Get started today.</h3>
        <p className="cta-text">
          Ready to take the first step towards a happier, healthier you?
          <br />
          Contact me to book your first session. I look forward to starting this
          therapeutic journey with you.
        </p>
        <div className="cta-button-wrap">
          <a href="/contact" className="cta-button">
            GET IN TOUCH&nbsp;&nbsp;{'\u2192'}
          </a>
        </div>
      </div>

      <style jsx>{`
        .cta-section {
          background-color: hsla(var(--darkAccent-hsl), 1);
          padding: var(--section-padding-medium) 0;
        }

        .cta-container {
          max-width: 700px;
          margin: 0 auto;
          padding: 0 4vw;
          text-align: center;
        }

        .cta-heading {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(28px, 3.5vw, 48px);
          font-weight: 500;
          font-style: italic;
          line-height: 1.3;
          color: hsla(30, 55.56%, 96.47%, 1);
          margin: 0 0 24px 0;
        }

        .cta-text {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(14px, 1.1vw, 17px);
          font-weight: 400;
          line-height: 1.7;
          color: hsla(30, 55.56%, 96.47%, 1);
          margin: 0 0 40px 0;
        }

        .cta-button-wrap {
          display: flex;
          justify-content: center;
        }

        .cta-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: 'Gopher', sans-serif;
          font-size: 12px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: hsla(30, 55.56%, 96.47%, 1);
          background: transparent;
          text-decoration: none;
          border: 1px solid hsla(30, 55.56%, 96.47%, 1);
          padding: 18px 36px;
          transition: all 0.3s ease;
          font-weight: 500;
        }

        .cta-button:hover {
          background-color: hsla(30, 55.56%, 96.47%, 1);
          color: hsla(95.29, 45.95%, 14.51%, 1);
        }
      `}</style>
    </section>
  )
}
