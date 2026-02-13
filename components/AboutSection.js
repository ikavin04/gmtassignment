export default function AboutSection() {
  return (
    <section className="py-20 lg:py-32 bg-[#f0ebe2]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left side - Content */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            <h2 className="text-[36px] md:text-[44px] lg:text-[52px] font-heading font-medium leading-[1.15] mb-8 text-[#2d3319]">
              Hi, I&apos;m Lilac.
            </h2>
            
            <p className="text-[16px] md:text-[18px] font-body leading-[1.7] mb-5 text-[#555]">
              I&apos;m committed to providing a safe and supportive environment where we can explore your thoughts, feelings, and behaviors.
            </p>

            <p className="text-[16px] md:text-[18px] font-body leading-[1.7] mb-12 text-[#555]">
              With empathy and guidance, we&apos;ll work together to navigate the challenges life throws your way.
            </p>

            <div>
              <a 
                href="#contact" 
                className="inline-flex items-center gap-3 px-6 py-3.5 border border-[#2d3319] text-[#2d3319] font-body text-[13px] tracking-[1.5px] uppercase transition-all duration-300 hover:bg-[#2d3319] hover:text-white"
              >
                LET&apos;S CHAT
                <span className="text-sm">→</span>
              </a>
            </div>
          </div>

          {/* Right side - Images (arch + circle) */}
          <div className="flex justify-center lg:justify-end order-1 lg:order-2 relative">
            {/* Large arch image */}
            <div 
              className="relative w-full max-w-[420px] lg:max-w-[460px] aspect-[3/4] overflow-hidden bg-gradient-to-br from-[#c8bfd4] via-[#d4c5e0] to-[#e8ddf0]"
              style={{ borderRadius: '230px 230px 0 0' }}
            >
              {/* Placeholder for flowers in vase image */}
              <div className="absolute inset-0 flex items-end justify-center">
                <div className="w-3/4 h-3/4 bg-gradient-to-t from-[#e8ddf0] to-transparent rounded-t-full opacity-50"></div>
              </div>
            </div>
            {/* Small circle image (white flowers) */}
            <div className="absolute -bottom-8 -right-4 lg:right-0 w-36 h-36 lg:w-44 lg:h-44 rounded-full overflow-hidden bg-gradient-to-br from-[#f0eef3] via-[#fff] to-[#e8ddf0] border-4 border-[#f0ebe2]">
              {/* Placeholder for white flowers closeup */}
              <div className="absolute inset-0 flex items-center justify-center opacity-30">
                <div className="w-2/3 h-2/3 rounded-full bg-white"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
