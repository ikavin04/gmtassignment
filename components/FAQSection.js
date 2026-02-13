'use client'

import { useState } from 'react'

export default function FAQSection() {
  const faqs = [
    {
      question: 'Do you take insurance?',
      answer: 'Yes, I accept most major insurance plans. Please contact me to verify your specific coverage before our first appointment.'
    },
    {
      question: 'What are your rates?',
      answer: 'My rates vary depending on the type and length of session. Please contact me for current pricing information. I also offer a sliding scale for clients who need financial flexibility.'
    },
    {
      question: 'Do you have any openings?',
      answer: 'I am currently accepting new clients. Please reach out to schedule an initial consultation and we can find a time that works for both of us.'
    }
  ]

  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="py-20 lg:py-32 bg-[#f5f2eb]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left side - Lavender Image */}
          <div className="flex justify-center lg:justify-start">
            <div 
              className="relative w-full max-w-[460px] lg:max-w-[500px] aspect-[3/4] overflow-hidden"
              style={{ borderRadius: '250px 250px 0 0' }}
            >
              <img 
                src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=600&q=80"
                alt="Dried lavender flowers"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right side - FAQs */}
          <div className="flex flex-col justify-center">
            <h2 className="text-[48px] md:text-[56px] lg:text-[68px] font-heading font-normal text-[#2d3319] mb-8 lg:mb-10">
              FAQs
            </h2>

            <div className="divide-y divide-[#2d3319]">
              {faqs.map((faq, index) => (
                <div key={index} className="py-7 lg:py-8">
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="flex items-center w-full text-left group gap-6"
                  >
                    <span className="text-[28px] lg:text-[32px] text-[#2d3319] flex-shrink-0 leading-none">
                      {openIndex === index ? '−' : '+'}
                    </span>
                    <h3 className="text-[26px] lg:text-[32px] font-heading font-normal text-[#2d3319]">
                      {faq.question}
                    </h3>
                  </button>
                  
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openIndex === index ? 'max-h-96 opacity-100 mt-6' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-[16px] lg:text-[18px] font-body text-[#555] leading-[1.7] ml-[52px] lg:ml-[60px]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
