import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function Contact() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section - Let's Connect */}
        <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-[#f5f2eb]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
            <h1 className="text-[56px] md:text-[72px] lg:text-[88px] xl:text-[100px] leading-[1.1] font-heading font-medium mb-16 lg:mb-20" style={{ color: '#4a5d23' }}>
              Let's Connect
            </h1>
            
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              {/* Left Column - Text & Image */}
              <div>
                <p className="text-[18px] lg:text-[20px] font-body mb-6" style={{ color: '#2d3319' }}>
                  Starting therapy is courageous.
                </p>
                <p className="text-[18px] lg:text-[20px] font-body mb-12" style={{ color: '#2d3319' }}>
                  Get in touch for questions, or to book a free 15-minute consultation.
                </p>
                
                {/* Flowers Image */}
                <div className="relative w-full max-w-[400px]">
                  <div className="relative rounded-full overflow-hidden bg-[#d4d0c8] aspect-square">
                    <img 
                      src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80" 
                      alt="Lilac flowers in vases"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column - HIPAA Notice */}
              <div className="lg:pt-8">
                <div className="p-10 lg:p-12" style={{ backgroundColor: '#4a5d23' }}>
                  <p className="text-[16px] lg:text-[18px] font-body leading-relaxed" style={{ color: '#f5f2eb' }}>
                    <strong>PLEASE NOTE:</strong> If you opt to use a "Form Block" on your contact page this is not HIPAA-compliant. Squarespace stores data that is input into forms in the Marketing tab under Profiles. Instead, you can embed a HIPAA-compliant form, a link to your client portal, or simply put your email address.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Book an Appointment Section */}
        <section className="py-20 lg:py-28 bg-[#f5f2eb]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
            <h2 className="text-[42px] md:text-[52px] lg:text-[62px] leading-[1.1] font-heading font-medium mb-8" style={{ color: '#2d3319' }}>
              Book an appointment.
            </h2>
            <p className="text-[17px] lg:text-[19px] font-body max-w-[900px] leading-relaxed mb-12" style={{ color: '#555' }}>
              Add some text here if you like, and add your scheduling widget below (you can get one by signing up for a scheduling account through Squarespace, the top-tier plan is HIPAA compliant OR you can use your client portal).
            </p>
            
            {/* Scheduling Widget Placeholder */}
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <div className="max-w-[500px] mx-auto">
                <p className="text-[14px] font-body mb-2" style={{ color: '#999' }}>
                  Powered by
                </p>
                <p className="text-[20px] font-heading font-medium mb-8" style={{ color: '#2d3319' }}>
                  acuity:scheduling
                </p>
                <div className="bg-white border-2 border-gray-200 rounded-lg p-10">
                  <h3 className="text-[24px] font-heading font-semibold mb-4" style={{ color: '#2d3319' }}>
                    This page is not active
                  </h3>
                  <p className="text-[15px] font-body mb-6" style={{ color: '#555' }}>
                    If you're the owner, please log into your account to start a free trial or subscribe.
                  </p>
                  <button className="bg-black text-white px-8 py-3.5 text-[14px] font-body uppercase tracking-wider hover:bg-gray-800 transition-colors">
                    GO TO ACCOUNT
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* My Office Section */}
        <section className="py-20 lg:py-28" style={{ backgroundColor: '#8b914d' }}>
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left Column - Office Info */}
              <div className="text-white">
                <h2 className="text-[42px] md:text-[52px] lg:text-[62px] leading-[1.1] font-heading font-medium mb-8">
                  My Office
                </h2>
                <p className="text-[18px] lg:text-[20px] font-body mb-8">
                  123 Example Street<br />
                  Minneapolis, MN
                </p>
                
                <h3 className="text-[32px] lg:text-[38px] font-heading font-medium mb-4">
                  Hours
                </h3>
                <p className="text-[18px] lg:text-[20px] font-body">
                  Monday – Friday<br />
                  10am – 6pm
                </p>
              </div>

              {/* Right Column - Map */}
              <div className="w-full h-[400px] lg:h-[450px] rounded-lg overflow-hidden shadow-lg">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d90281.68114113283!2d-93.3647943!3d44.9772995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x52b333909377bbbd%3A0x939fc9842f7aee07!2sMinneapolis%2C%20MN!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </section>

        {/* Find me on social Section */}
        <section className="py-20 lg:py-28 bg-[#f5f2eb]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
            <h2 className="text-[42px] md:text-[52px] lg:text-[62px] leading-[1.1] font-heading font-medium mb-12 lg:mb-16" style={{ color: '#2d3319' }}>
              Find me on social.
            </h2>
            
            {/* Social Images Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              <a href="#" className="block aspect-square overflow-hidden hover:opacity-90 transition-opacity">
                <img 
                  src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&q=80" 
                  alt="Social media post"
                  className="w-full h-full object-cover"
                />
              </a>
              <a href="#" className="block aspect-square overflow-hidden hover:opacity-90 transition-opacity">
                <img 
                  src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=600&q=80" 
                  alt="Social media post"
                  className="w-full h-full object-cover"
                />
              </a>
              <a href="#" className="block aspect-square overflow-hidden hover:opacity-90 transition-opacity">
                <img 
                  src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80" 
                  alt="Social media post"
                  className="w-full h-full object-cover"
                />
              </a>
              <a href="#" className="block aspect-square overflow-hidden hover:opacity-90 transition-opacity">
                <img 
                  src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&q=80" 
                  alt="Social media post"
                  className="w-full h-full object-cover"
                />
              </a>
            </div>
          </div>
        </section>

        {/* Extended Footer Section */}
        <section className="py-16 lg:py-20 bg-[#f5f2eb] border-t border-gray-200">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
            <div className="grid md:grid-cols-3 gap-12 lg:gap-20 mb-16 lg:mb-20">
              {/* Column 1 - Contact Info */}
              <div>
                <h3 className="text-[22px] lg:text-[28px] font-heading font-medium text-[#2d3319] mb-5">
                  Lilac Template
                </h3>
                <p className="text-[15px] lg:text-[17px] font-body text-[#555] leading-[1.7] mb-6">
                  123 Example Road<br />
                  Minneapolis, MN
                </p>
                <p className="text-[15px] lg:text-[17px] font-body mb-2">
                  <a href="mailto:email@example.com" className="text-[#555] hover:text-[#2d3319] underline underline-offset-4 transition-colors">
                    email@example.com
                  </a>
                </p>
                <p className="text-[15px] lg:text-[17px] font-body">
                  <a href="tel:5555555555" className="text-[#555] hover:text-[#2d3319] underline underline-offset-4 transition-colors">
                    (555) 555-5555
                  </a>
                </p>
              </div>

              {/* Column 2 - Hours */}
              <div>
                <h3 className="text-[22px] lg:text-[28px] font-heading font-medium text-[#2d3319] mb-5">
                  Hours
                </h3>
                <p className="text-[15px] lg:text-[17px] font-body text-[#555] leading-[1.7]">
                  Monday – Friday<br />
                  10am – 6pm
                </p>
              </div>

              {/* Column 3 - Navigation */}
              <div>
                <h3 className="text-[22px] lg:text-[28px] font-heading font-medium text-[#2d3319] mb-5">
                  Find
                </h3>
                <nav className="flex flex-col gap-2.5">
                  <a href="/" className="text-[15px] lg:text-[17px] font-body text-[#555] hover:text-[#2d3319] underline underline-offset-4 transition-colors">
                    Home
                  </a>
                  <a href="/contact" className="text-[15px] lg:text-[17px] font-body text-[#555] hover:text-[#2d3319] underline underline-offset-4 transition-colors">
                    Contact
                  </a>
                  <a href="/blog" className="text-[15px] lg:text-[17px] font-body text-[#555] hover:text-[#2d3319] underline underline-offset-4 transition-colors">
                    Blog
                  </a>
                </nav>
              </div>
            </div>

            {/* Legal Links */}
            <div className="text-center mb-6">
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-6">
                <a href="#" className="text-[14px] lg:text-[15px] font-body text-[#555] hover:text-[#2d3319] underline underline-offset-4 transition-colors">
                  Privacy & Cookies Policy
                </a>
                <a href="#" className="text-[14px] lg:text-[15px] font-body text-[#555] hover:text-[#2d3319] underline underline-offset-4 transition-colors">
                  Good Faith Estimate
                </a>
                <a href="#" className="text-[14px] lg:text-[15px] font-body text-[#555] hover:text-[#2d3319] underline underline-offset-4 transition-colors">
                  Website Terms & Conditions
                </a>
                <a href="#" className="text-[14px] lg:text-[15px] font-body text-[#555] hover:text-[#2d3319] underline underline-offset-4 transition-colors">
                  Disclaimer
                </a>
              </div>
              
              <p className="text-[14px] lg:text-[15px] font-body text-[#555] mb-6">
                Website Template Credits:{' '}
                <a href="https://gobloomcreative.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[#2d3319] transition-colors">
                  Go Bloom Creative
                </a>
              </p>
            </div>

            {/* Copyright */}
            <div className="text-center pt-6 border-t border-gray-200">
              <p className="text-[14px] font-body text-[#555]">
                All Rights Reserved © 2024 Your Business Name Here, LLC.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
