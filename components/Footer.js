import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#f5f2eb]">
      {/* Top Footer Section */}
      <div className="py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid md:grid-cols-3 gap-12 lg:gap-20">
            {/* Column 1 - Contact Info */}
            <div>
              <h3 className="text-[22px] lg:text-[26px] font-heading font-normal text-[#2d3319] mb-6">
                Lilac Template
              </h3>
              <div className="space-y-5">
                <p className="text-[15px] lg:text-[17px] font-body text-[#555] leading-[1.7]">
                  123 Example Road<br />
                  Minneapolis, MN
                </p>
                <div className="space-y-2">
                  <a href="mailto:email@example.com" className="block text-[15px] lg:text-[17px] font-body text-[#555] hover:text-[#2d3319] underline underline-offset-4 transition-colors">
                    email@example.com
                  </a>
                  <a href="tel:555-555-5555" className="block text-[15px] lg:text-[17px] font-body text-[#555] hover:text-[#2d3319] underline underline-offset-4 transition-colors">
                    (555) 555-5555
                  </a>
                </div>
              </div>
            </div>

            {/* Column 2 - Hours */}
            <div>
              <h3 className="text-[22px] lg:text-[26px] font-heading font-normal text-[#2d3319] mb-6">
                Hours
              </h3>
              <p className="text-[15px] lg:text-[17px] font-body text-[#555] leading-[1.7]">
                Monday – Friday<br />
                10am – 6pm
              </p>
            </div>

            {/* Column 3 - Navigation Links */}
            <div>
              <h3 className="text-[22px] lg:text-[26px] font-heading font-normal text-[#2d3319] mb-6">
                Find
              </h3>
              <nav className="flex flex-col gap-2.5">
                <Link href="/" className="text-[15px] lg:text-[17px] font-body text-[#555] hover:text-[#2d3319] underline underline-offset-4 transition-colors">
                  Home
                </Link>
                <Link href="/contact" className="text-[15px] lg:text-[17px] font-body text-[#555] hover:text-[#2d3319] underline underline-offset-4 transition-colors">
                  Contact
                </Link>
                <Link href="/blog" className="text-[15px] lg:text-[17px] font-body text-[#555] hover:text-[#2d3319] underline underline-offset-4 transition-colors">
                  Blog
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Section */}
      <div className="bg-[#ddd8cc] py-12 lg:py-14">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          {/* Legal Links */}
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mb-6">
            <Link href="/privacy" className="text-[14px] lg:text-[15px] font-body text-[#555] hover:text-[#2d3319] underline underline-offset-4 transition-colors">
              Privacy & Cookies Policy
            </Link>
            <Link href="/good-faith-estimate" className="text-[14px] lg:text-[15px] font-body text-[#555] hover:text-[#2d3319] underline underline-offset-4 transition-colors">
              Good Faith Estimate
            </Link>
            <Link href="/terms" className="text-[14px] lg:text-[15px] font-body text-[#555] hover:text-[#2d3319] underline underline-offset-4 transition-colors">
              Website Terms & Conditions
            </Link>
            <Link href="/disclaimer" className="text-[14px] lg:text-[15px] font-body text-[#555] hover:text-[#2d3319] underline underline-offset-4 transition-colors">
              Disclaimer
            </Link>
          </div>

          {/* Template Credits */}
          <p className="text-center text-[14px] lg:text-[15px] font-body text-[#555] mb-8">
            Website Template Credits:{' '}
            <a href="https://gobloomcreative.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[#2d3319] transition-colors">
              Go Bloom Creative
            </a>
          </p>

          {/* Copyright */}
          <p className="text-center text-[14px] lg:text-[15px] font-body text-[#555]">
            All Rights Reserved © 2024 Your Business Name Here, LLC.
          </p>
        </div>
      </div>
    </footer>
  )
}
