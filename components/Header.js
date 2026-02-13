'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="header">
      <div className="header-inner">
        {/* Site Title */}
        <div className="header-title">
          <Link href="/">Lilac Template</Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="header-nav-desktop">
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        {/* Mobile Hamburger - double line style */}
        <button
          className="header-burger"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close Menu' : 'Open Menu'}
        >
          <div className="burger-inner">
            <div className="top-bun"></div>
            <div className="bottom-bun"></div>
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="header-mobile-menu">
          <nav className="header-mobile-nav">
            <Link href="/blog" onClick={() => setMobileOpen(false)}>
              Blog
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)}>
              Contact
            </Link>
          </nav>
        </div>
      )}

      <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background-color: hsla(30, 55.56%, 96.47%, 0.97);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        .header-inner {
          max-width: 1500px;
          margin: 0 auto;
          padding: 20px 4vw;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        /* Site title */
        .header-title :global(a) {
          font-family: 'Gopher', sans-serif;
          font-size: clamp(20px, 2vw, 26px);
          font-weight: 500;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          text-decoration: none;
          letter-spacing: 0.5px;
        }

        /* Desktop nav */
        .header-nav-desktop {
          display: none;
          align-items: center;
          gap: 32px;
        }

        @media (min-width: 768px) {
          .header-nav-desktop {
            display: flex;
          }
        }

        .header-nav-desktop :global(a) {
          font-family: 'Gopher', sans-serif;
          font-size: 14px;
          font-weight: 400;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          text-decoration: none;
          letter-spacing: 0.5px;
          transition: opacity 0.3s ease;
        }

        .header-nav-desktop :global(a:hover) {
          opacity: 0.6;
        }

        /* Hamburger - double line, 1px thin */
        .header-burger {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 8px;
          background: none;
          border: none;
          cursor: pointer;
        }

        @media (min-width: 768px) {
          .header-burger {
            display: none;
          }
        }

        .burger-inner {
          display: flex;
          flex-direction: column;
          gap: 6px;
          width: 24px;
        }

        .top-bun,
        .bottom-bun {
          width: 100%;
          height: 1px;
          background-color: hsla(95.29, 45.95%, 14.51%, 1);
        }

        /* Mobile menu */
        .header-mobile-menu {
          padding: 0 4vw 24px;
          background-color: hsla(30, 55.56%, 96.47%, 1);
        }

        @media (min-width: 768px) {
          .header-mobile-menu {
            display: none;
          }
        }

        .header-mobile-nav {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .header-mobile-nav :global(a) {
          font-family: 'Gopher', sans-serif;
          font-size: 16px;
          font-weight: 400;
          color: hsla(95.29, 45.95%, 14.51%, 1);
          text-decoration: none;
          padding: 4px 0;
        }
      `}</style>
    </header>
  )
}
