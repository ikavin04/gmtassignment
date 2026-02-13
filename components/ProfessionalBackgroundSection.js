'use client'

import { useState } from 'react'

export default function ProfessionalBackgroundSection() {
  const items = [
    {
      title: 'Education',
      content: 'Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea.'
    },
    {
      title: 'Licensure',
      content: 'Licensed Professional Counselor with full credentials and continuing education in evidence-based therapeutic practices.'
    },
    {
      title: 'Certifications',
      content: 'Certified in multiple therapeutic modalities including CBT, DBT, and EMDR with ongoing professional development.'
    }
  ]

  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="py-20 lg:py-32 bg-[#e8e3d9]">
      <div className="max-w-[800px] mx-auto px-6 md:px-10 lg:px-12">
        <h2 className="text-[34px] md:text-[44px] lg:text-[52px] font-heading font-medium italic text-[#2d3319] text-center mb-16 lg:mb-20">
          My Professional Background
        </h2>

        <div className="divide-y divide-[#b8b3a6]">
          {items.map((item, index) => (
            <div key={index} className="py-5 lg:py-6">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex items-center justify-between w-full text-left group"
              >
                <h3 className="text-[18px] lg:text-[22px] font-heading font-normal text-[#2d3319]">
                  {item.title}
                </h3>
                <span className="text-[20px] text-[#2d3319] flex-shrink-0">
                  {openIndex === index ? '−' : '+'}
                </span>
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-[15px] lg:text-[17px] font-body text-[#555] leading-[1.7] ml-8">
                  {item.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
