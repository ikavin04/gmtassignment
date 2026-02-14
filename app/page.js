import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import FulfillingLifeSection from '@/components/FulfillingLifeSection'
import SpecialtiesSection from '@/components/SpecialtiesSection'
import NotAloneSection from '@/components/NotAloneSection'
import AboutSection from '@/components/AboutSection'
import FAQSection from '@/components/FAQSection'
import ProfessionalBackgroundSection from '@/components/ProfessionalBackgroundSection'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroSection />
        <FulfillingLifeSection />
        <SpecialtiesSection />
        <NotAloneSection />
        <AboutSection />
        <FAQSection />
        <ProfessionalBackgroundSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
