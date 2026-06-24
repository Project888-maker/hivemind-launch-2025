import Navbar from '../components/Navbar'
import Hero from '../components/sections/Hero'
import Agents from '../components/sections/Agents'
import HowItWorks from '../components/sections/HowItWorks'
import Features from '../components/sections/Features'
import Testimonials from '../components/sections/Testimonials'
import FAQ from '../components/sections/FAQ'
import Footer from '../components/Footer'
import PricingModal from '../components/PricingModal'

export default function Home() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen">
      <Navbar />
      <Hero />
      <Agents />
      <HowItWorks />
      <Features />
      <Testimonials />
      <FAQ />
      <Footer />
      <PricingModal />
    </main>
  )
}