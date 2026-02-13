'use client'

import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="site-footer">
      {/* Top Footer Section - 3 columns */}
      <div className="footer-top">
        <div className="footer-container">
          <div className="footer-grid">
            {/* Column 1 - Contact Info */}
            <div className="footer-col">
              <h3 className="footer-col-heading">Lilac Template</h3>
              <div className="footer-info">
                <p className="footer-text">
                  123 Example Road<br />
                  Minneapolis, MN
                </p>
                <div className="footer-links-group">
                  <a href="mailto:email@example.com" className="footer-link">
                    email@example.com
                  </a>
                  <a href="tel:555-555-5555" className="footer-link">
                    (555) 555-5555
                  </a>
                </div>
              </div>
            </div>

            {/* Column 2 - Hours */}
            <div className="footer-col">
              <h4 className="footer-col-heading">Hours</h4>
              <p className="footer-text">
                Monday {'\u2013'} Friday<br />
                10am {'\u2013'} 6pm
              </p>
            </div>

            {/* Column 3 - Navigation Links - RIGHT aligned */}
            <div className="footer-col footer-col-right">
              <h4 className="footer-col-heading">Find</h4>
              <nav className="footer-nav">
                <Link href="/" className="footer-link">Home</Link>
                <Link href="/contact" className="footer-link">Contact</Link>
                <Link href="/blog" className="footer-link">Blog</Link>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Section */}
      <div className="footer-bottom">
        <div className="footer-container">
          <div className="footer-legal-links">
            <Link href="/privacy" className="footer-legal-link">
              Privacy & Cookies Policy
            </Link>
            <Link href="/good-faith-estimate" className="footer-legal-link">
              Good Faith Estimate
            </Link>
            <Link href="/terms" className="footer-legal-link">
              Website Terms & Conditions
            </Link>
            <Link href="/disclaimer" className="footer-legal-link">
              Disclaimer
            </Link>
          </div>

          <p className="footer-credits">
            Website Template Credits:{' '}
            <a
              href="https://gobloomcreative.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-credits-link"
            >
              Go Bloom Creative
            </a>
          </p>

          <p className="footer-copyright">
            All Rights Reserved © 2024 Your Business Name Here, LLC.
          </p>
        </div>
      </div>

      <style jsx>{`
        .site-footer {
          font-family: 'Gopher', sans-serif;
        }

        .footer-container {
          max-width: 1500px;
          margin: 0 auto;
          padding: 0 4vw;
        }

        /* Top Footer */
        .footer-top {
          background-color: hsla(var(--white-hsl), 1);
          padding: 60px 0 70px;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
        }

        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: 4fr 1fr 1fr;
            gap: 60px;
          }
        }

        .footer-col-heading {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(20px, 1.6vw, 26px);
          font-weight: 400;
          line-height: 1.3;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          margin: 0 0 20px 0;
        }

        .footer-col-right .footer-col-heading {
          text-align: left;
        }
        
        @media (min-width: 768px) {
          .footer-col-right .footer-col-heading {
            text-align: right;
          }
        }

        .footer-info {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .footer-text {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(14px, 1vw, 17px);
          font-weight: 400;
          line-height: 1.7;
          color: hsla(95.29, 45.95%, 14.51%, 0.7);
          margin: 0;
        }

        .footer-links-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .footer-link {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(14px, 1vw, 17px);
          font-weight: 400;
          line-height: 1.7;
          color: hsla(95.29, 45.95%, 14.51%, 0.7);
          text-decoration: underline;
          text-underline-offset: 4px;
          transition: color 0.3s ease;
        }

        .footer-link:hover {
          color: hsla(95.29, 45.95%, 14.51%, 1);
        }

        .footer-nav {
          display: flex;
          flex-direction: column;
          gap: 8px;
          align-items: flex-start;
        }

        @media (min-width: 768px) {
          .footer-col-right .footer-nav {
            align-items: flex-end;
            text-align: right;
          }
        }

        /* Bottom Footer */
        .footer-bottom {
          background-color: hsla(var(--lightAccent-hsl), 1);
          padding: 40px 0 50px;
        }

        .footer-legal-links {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 16px;
          margin-bottom: 20px;
        }

        .footer-legal-link {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(13px, 0.9vw, 15px);
          font-weight: 400;
          color: hsla(95.29, 45.95%, 14.51%, 0.7);
          text-decoration: underline;
          text-underline-offset: 4px;
          transition: color 0.3s ease;
        }

        .footer-legal-link:hover {
          color: hsla(95.29, 45.95%, 14.51%, 1);
        }

        .footer-credits {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(13px, 0.9vw, 15px);
          font-weight: 400;
          color: hsla(95.29, 45.95%, 14.51%, 0.7);
          text-align: center;
          margin: 0 0 24px 0;
        }

        .footer-credits-link {
          text-decoration: underline;
          text-underline-offset: 4px;
          color: inherit;
          transition: color 0.3s ease;
        }

        .footer-credits-link:hover {
          color: hsla(95.29, 45.95%, 14.51%, 1);
        }

        .footer-copyright {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(13px, 0.9vw, 15px);
          font-weight: 400;
          color: hsla(95.29, 45.95%, 14.51%, 0.7);
          text-align: center;
          margin: 0;
        }
      `}</style>
    </footer>
  )
}
