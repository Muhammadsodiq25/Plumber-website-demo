import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ServicesGrid from './components/ServicesGrid'
import Portfolio from './components/Portfolio'
import Testimonials from './components/Testimonials'
import ManifestoSection from './components/ManifestoSection'
import ProcessTimeline from './components/ProcessTimeline'
import SmartInfrastructure from './components/SmartInfrastructure'
import VanguardConcierge from './components/VanguardConcierge'
import FluidityJournal from './components/FluidityJournal'
import Footer from './components/Footer'

export default function App(){
  return (
    <div className="min-h-screen w-full">
      <Navbar />
      <main className="pt-24">
        <Hero />
        <section className="py-20">
          <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <ServicesGrid />
          </div>
        </section>
        <section className="py-20">
          <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <Portfolio />
          </div>
        </section>
        <section className="py-20 bg-transparent">
          <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <Testimonials />
          </div>
        </section>
        <ManifestoSection />
        <ProcessTimeline />
        <SmartInfrastructure />
        <VanguardConcierge />
        <FluidityJournal />
      </main>
      <Footer />
    </div>
  )
}
