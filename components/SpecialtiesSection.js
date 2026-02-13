export default function SpecialtiesSection() {
  const specialties = [
    {
      title: 'Self-Esteem',
      description: 'Building a strong sense of self-worth is key to living a fulfilled life. Let\'s work together to bolster your self-esteem.',
      bgGradient: 'from-[#8b9968] via-[#a5b07e] to-[#c8c3a0]'
    },
    {
      title: 'Relationships',
      description: 'Navigating relationships can be complex. I\'m here to guide you through these complexities to help you form healthier connections.',
      bgGradient: 'from-[#9b8bb0] via-[#b49ec7] to-[#d4c5e0]'
    },
    {
      title: 'Burnout',
      description: 'Feeling overwhelmed by your career is more common than you think. Together, we\'ll identify strategies to manage and prevent burnout.',
      bgGradient: 'from-[#d4c5a0] via-[#c8c3a0] to-[#b8a88e]'
    }
  ]

  return (
    <section className="py-20 lg:py-32 bg-[#e8e3d9]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <h2 className="text-[40px] md:text-[52px] lg:text-[64px] font-heading font-medium text-[#2d3319] text-center mb-16 lg:mb-20">
          My Specialties
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {specialties.map((specialty, index) => (
            <div key={index} className="border border-[#b8b3a6] bg-[#e8e3d9] p-8 lg:p-10 flex flex-col">
              <h3 className="text-[22px] lg:text-[26px] font-heading font-semibold text-[#2d3319] mb-5">
                {specialty.title}
              </h3>
              
              <p className="text-[15px] lg:text-[16px] font-body text-[#555] mb-8 leading-[1.7] flex-grow">
                {specialty.description}
              </p>

              <div className={`relative w-full aspect-square rounded-full overflow-hidden mt-auto bg-gradient-to-br ${specialty.bgGradient}`}>
                {/* Placeholder - replace with actual circular image */}
                <div className="absolute inset-0 flex items-center justify-center opacity-30">
                  <div className="w-1/2 h-1/2 rounded-full bg-white/20"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
