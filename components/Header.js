'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50" style={{ backgroundColor: 'rgba(245, 242, 235, 0.97)', backdropFilter: 'blur(10px)' }}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-5 flex items-center justify-between">
        <Link href="/" className="text-[22px] md:text-[26px] font-heading font-medium" style={{ color: '#2d3319' }}>
          Lilac Template
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          <Link 
            href="/blog" 
            className="text-[16px] font-body transition-opacity hover:opacity-70"
            style={{ color: '#2d3319' }}
          >
            Blog
          </Link>
          <Link 
            href="/contact" 
            className="text-[16px] font-body transition-opacity hover:opacity-70"
            style={{ color: '#2d3319' }}
          >
            Contact
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button 
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-[2px] bg-[#2d3319]"></span>
          <span className="block w-6 h-[2px] bg-[#2d3319]"></span>
          <span className="block w-6 h-[2px] bg-[#2d3319]"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden px-6 pb-6 bg-[#f5f2eb]">
          <nav className="flex flex-col gap-4">
            <Link href="/blog" className="text-[16px] font-body py-2 text-[#2d3319]" onClick={() => setMobileOpen(false)}>
              Blog
            </Link>
            <Link href="/contact" className="text-[16px] font-body py-2 text-[#2d3319]" onClick={() => setMobileOpen(false)}>
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
