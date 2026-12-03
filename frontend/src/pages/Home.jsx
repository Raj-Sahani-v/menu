import BenefitsSection from '../components/home/BenefitsSection.jsx'
import HeroSection from '../components/home/HeroSection.jsx'
import HowItWorksSection from '../components/home/HowItWorksSection.jsx'
import LeadFormSection from '../components/home/LeadFormSection.jsx'
import PricingSection from '../components/home/PricingSection.jsx'

export default function Home() {
  return (
    <>
      <HeroSection />
      <HowItWorksSection />
      <BenefitsSection />
      <PricingSection />
      <LeadFormSection />
    </>
  )
}
