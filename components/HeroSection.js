export default function HeroSection() {
  return (
    <section className="bg-[#f5f2eb] pt-[72px]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row items-stretch min-h-[calc(100vh-72px)]">
          {/* Left side - Arch Image */}
          <div className="lg:w-[48%] flex items-end justify-center lg:justify-start pt-8 lg:pt-0 order-2 lg:order-1">
            <div 
              className="relative w-full max-w-[520px] lg:max-w-[560px] overflow-hidden"
              style={{ 
                borderRadius: '300px 300px 0 0',
                height: 'calc(100vh - 120px)',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1621600411688-4be93cd68504?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Woman holding bouquet of lilac flowers"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right side - Content */}
          <div className="lg:w-[52%] flex flex-col justify-center items-center text-center lg:pl-12 xl:pl-20 order-1 lg:order-2 py-12 lg:py-0">
            <h1 className="text-[48px] md:text-[64px] lg:text-[80px] xl:text-[88px] font-heading font-medium leading-[1.05] mb-8 text-[#2d3319]">
              Live your life<br />
              in full bloom
            </h1>
            
            <p className="text-[17px] md:text-[19px] font-body mb-12 text-[#2d3319]">
              Therapy for Adults in Minneapolis, MN.
            </p>

            <div className="w-full flex justify-center">
              <a 
                href="/contact" 
                className="inline-flex items-center gap-3 px-7 py-4 border border-[#2d3319]/40 text-[#2d3319] font-body text-[12px] tracking-[2px] uppercase transition-all duration-300 hover:bg-[#2d3319] hover:text-white"
              >
                CONNECT WITH ME
                <span className="text-[14px]">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
