import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Services from './components/Services'
import ScholarshipFinder from './components/ScholarshipFinder'
import AusbildungSpotlight from './components/AusbildungSpotlight'
import VisaServices from './components/VisaServices'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import Blog from './components/Blog'
import CTABanner from './components/CTABanner'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navigation />
      <main>
        <Hero />
        <Services />
        <ScholarshipFinder />
        <AusbildungSpotlight />
        <VisaServices />
        <HowItWorks />
        <Testimonials />
        <Blog />
        <CTABanner />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
