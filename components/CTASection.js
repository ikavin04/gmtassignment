export default function CTASection() {
  return (
    <section className="py-20 lg:py-32 bg-[#8b8c5c]">
      <div className="max-w-[700px] mx-auto px-6 md:px-10 lg:px-12 text-center">
        <h2 className="text-[34px] md:text-[44px] lg:text-[52px] font-heading font-medium text-white mb-8">
          Get started today.
        </h2>
        
        <p className="text-[16px] md:text-[18px] font-body text-white/90 mb-12 leading-[1.7]">
          Ready to take the first step towards a happier, healthier you? Contact me to book your first session. I look forward to starting this therapeutic journey with you.
        </p>

        <a 
          href="#contact" 
          className="inline-flex items-center gap-3 px-6 py-3.5 border border-white text-white font-body text-[13px] tracking-[1.5px] uppercase transition-all duration-300 hover:bg-white hover:text-[#8b8c5c]"
        >
          GET IN TOUCH
          <span className="text-sm">→</span>
        </a>
      </div>
    </section>
  )
}
