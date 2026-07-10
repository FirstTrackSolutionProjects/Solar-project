import Hero from "../components/Hero.jsx"
import AboutOpportunity from "../components/AboutOpportunity.jsx"
import OurSolutions from "../components/OurSolutions.jsx"
import PricingOnGrid from "../components/PricingOnGrid.jsx"
import PricingHybrid from "../components/PricingHybrid.jsx"
import OnGridVsHybrid from "../components/OnGridVsHybrid.jsx"
import WhatsIncluded from "../components/WhatsIncluded.jsx"
import ContactCTA from "../components/ContactCTA.jsx"

function Home() {
  return (
    <>
      <Hero />
      <AboutOpportunity />
      <OurSolutions />
      <PricingOnGrid />
      <PricingHybrid />
      <OnGridVsHybrid />
      <WhatsIncluded />
      <ContactCTA />
    </>
  )
}

export default Home