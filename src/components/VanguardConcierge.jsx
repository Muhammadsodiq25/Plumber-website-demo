import React from 'react'
import { Check } from 'lucide-react'
import { motion } from 'framer-motion'

const benefits = [
  '24/7/365 Sovereign Priority Engineering',
  'Bi-Annual Ultrasonic Pipe Integrity Audits',
  'Dedicated Lead System Architect'
]

export default function VanguardConcierge(){
  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <motion.div initial={{opacity:0, y:24}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{duration:0.9, ease:[0.16,1,0.3,1]}} className="mx-auto max-w-5xl rounded-[2.5rem] border border-amber-500/20 bg-gradient-to-br from-zinc-900 via-neutral-950 to-zinc-900 p-10 shadow-2xl shadow-amber-500/5">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.7fr] items-center">
            <div className="space-y-6">
              <div className="inline-flex rounded-full border border-amber-500/20 bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.35em] text-amber-200/80">The Vanguard Concierge</div>
              <div className="text-4xl font-serif text-white">An elite private-tier service for luxury estate owners.</div>
              <p className="max-w-2xl text-zinc-400">A quietly definitive membership that gives residences the highest order of engineering attention, fidelity, and operational discretion.</p>
              <button className="inline-flex items-center rounded-full border border-amber-400/40 bg-transparent px-7 py-3 text-sm font-semibold uppercase tracking-[0.24em] text-amber-100 transition hover:bg-amber-500/10 hover:border-amber-300/60">Apply for Access</button>
            </div>
            <div className="rounded-[2rem] bg-zinc-950/80 p-8 shadow-xl shadow-black/10">
              <div className="space-y-5">
                {benefits.map(benefit=>(
                  <div key={benefit} className="flex items-start gap-4 rounded-3xl border border-zinc-800/70 bg-zinc-900/60 p-5">
                    <Check className="mt-1 text-amber-400" size={20} />
                    <p className="text-sm text-zinc-200">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
