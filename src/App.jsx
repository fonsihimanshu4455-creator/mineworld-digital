import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Stats from './components/Stats.jsx'
import Marquee from './components/Marquee.jsx'
import Services from './components/Services.jsx'
import Industries from './components/Industries.jsx'
import Process from './components/Process.jsx'
import CaseStudies from './components/CaseStudies.jsx'
import ReelShowcase from './components/ReelShowcase.jsx'
import WhyUs from './components/WhyUs.jsx'
import Team from './components/Team.jsx'
import Testimonials from './components/Testimonials.jsx'
import Packages from './components/Packages.jsx'
import CTABanner from './components/CTABanner.jsx'
import FAQ from './components/FAQ.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import CursorSpot from './components/CursorSpot.jsx'
import FloatingCTA from './components/FloatingCTA.jsx'
import { useReveal } from './hooks/useScroll.js'

export default function App() {
  useReveal()
  return (
    <div className="app">
      <ScrollProgress />
      <CursorSpot />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Services />
        <Industries />
        <Process />
        <CaseStudies />
        <ReelShowcase />
        <WhyUs />
        <Team />
        <Testimonials />
        <Packages />
        <CTABanner />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  )
}
