import React from 'react'

export default function Footer(){
  return (
    <footer className="relative overflow-hidden border-t border-zinc-800 bg-zinc-950/80 text-zinc-300">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.08),transparent_35%)]" />
      <div className="container relative mx-auto px-6 md:px-12 lg:px-24 py-24">
        <div className="pointer-events-none absolute inset-x-0 top-8 text-center text-[5rem] font-serif uppercase tracking-[0.8em] text-zinc-800/60 sm:text-[6rem] md:text-[7rem] lg:text-[8rem]">A U R A P L U M B</div>
        <div className="relative space-y-16">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr_0.8fr]">
            <div className="space-y-4">
              <div className="text-sm uppercase tracking-[0.3em] text-amber-200/80">Services</div>
              <ul className="space-y-3 text-sm text-zinc-400">
                <li>Architectural Fixtures</li>
                <li>System Engineering</li>
                <li>Precision Maintenance</li>
              </ul>
            </div>
            <div className="space-y-4">
              <div className="text-sm uppercase tracking-[0.3em] text-amber-200/80">Masterpieces</div>
              <ul className="space-y-3 text-sm text-zinc-400">
                <li>Private Residences</li>
                <li>Wellness Villas</li>
                <li>Estate Estates</li>
              </ul>
            </div>
            <div className="space-y-4">
              <div className="text-sm uppercase tracking-[0.3em] text-amber-200/80">Concierge</div>
              <ul className="space-y-3 text-sm text-zinc-400">
                <li>Vanguard Membership</li>
                <li>Lifetime Calibration</li>
                <li>Global Support</li>
              </ul>
            </div>
          </div>
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="text-sm uppercase tracking-[0.3em] text-amber-200/80">Legal</div>
              <p className="text-sm text-zinc-400">Terms · Privacy · Compliance Charter</p>
            </div>
            <div className="space-y-4">
              <div className="text-sm uppercase tracking-[0.3em] text-amber-200/80">Contact</div>
              <div className="space-y-3 text-sm text-zinc-300">
                <div className="tracking-widest hover:text-white transition-all">+1 212 555 0147</div>
                <div className="tracking-widest hover:text-white transition-all">21 Madison Avenue, New York</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
