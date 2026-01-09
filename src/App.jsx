import { Navbar } from "./components/Navbar"
import { Hero } from "./components/Hero"
import { Features } from "./components/Features"
import { Pricing } from "./components/Pricing"
import { Testimonials } from "./components/Testimonials"
import { FinalCTA } from "./components/FinalCTA"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      
      {/* NAVBAR */}
      <Navbar>
        <Navbar.Logo />
        <Navbar.Links />
        <Navbar.CTA />
      </Navbar>

      {/* HERO */}
      <Hero>
        <Hero.Content
          title="Build & Scale Your SaaS Product"
          subtitle="A modern platform to launch faster and grow smarter."
        />
        <Hero.Image />
      </Hero>

      {/* FEATURES */}
      <Features>
        <Features.Header />
        <Features.Grid />
      </Features>

      {/* PRICING */}
      <Pricing>
        <Pricing.Header />
        <Pricing.Cards />
      </Pricing>

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* FINAL CTA */}
      <FinalCTA />

      {/* FOOTER */}
      <Footer />
    </div>
  )
}
