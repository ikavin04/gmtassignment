export default function NotAloneSection() {
  const challenges = [
    'Persistent feelings of sadness or hopelessness',
    'Trouble focusing or making decisions',
    'Difficulty maintaining relationships',
    'Feeling constantly exhausted or unmotivated',
    'A pervasive sense of being overwhelmed'
  ]

  return (
    <section className="bg-white">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 items-stretch min-h-[700px]">
          {/* Left side - Image */}
          <div className="relative min-h-[400px] lg:min-h-0 bg-gradient-to-br from-[#d4c5a0] via-[#e8ddf0] to-[#c8bfd4]">
            {/* Placeholder for woman looking up image */}
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              <div className="w-48 h-64 rounded-t-full bg-[#b8a88e]"></div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="flex flex-col justify-center bg-[#c8bfd4] px-8 md:px-12 lg:px-16 py-16 lg:py-24">
            <h2 className="text-[34px] md:text-[44px] lg:text-[54px] font-heading font-medium leading-[1.1] mb-6 text-[#2d3319]">
              You don&apos;t have to do this all <em className="italic">alone.</em>
            </h2>
            
            <p className="text-[17px] md:text-[19px] font-body text-[#2d3319] mb-8 font-medium">
              If you are facing any of these, there&apos;s hope:
            </p>

            <ul className="space-y-4 mb-10">
              {challenges.map((challenge, index) => (
                <li key={index} className="flex items-start gap-3 text-[16px] md:text-[18px] font-body text-[#2d3319]">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#2d3319] flex-shrink-0"></span>
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>

            <p className="text-[16px] md:text-[18px] font-body text-[#2d3319] leading-[1.7]">
              With empathy and guidance, we&apos;ll work together to navigate the challenges life throws your way.
            </p>

            <div className="mt-10 border-t pt-6 border-[#b8a8c4]">
              <a 
                href="#contact" 
                className="inline-flex items-center gap-3 font-body text-[13px] tracking-[1.5px] uppercase text-[#2d3319] transition-all duration-300 hover:opacity-70"
              >
                WORK WITH ME
                <span className="text-sm">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
