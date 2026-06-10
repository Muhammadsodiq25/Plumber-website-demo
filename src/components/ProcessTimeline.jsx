import React from 'react'
import { motion } from 'framer-motion'

const steps = [
  {label:'Architectural Assessment', desc:'Site, form, and spatial intent inform every system.'},
  {label:'Fluid Dynamics Engineering', desc:'Precision flow modeling tailored to refined water signatures.'},
  {label:'Masterful Artisanship', desc:'Hand-finished assemblies fused with architectural intent.'},
  {label:'Lifetime Calibration', desc:'Continuous tuning ensures enduring silence and performance.'}
]

const item = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease:[0.16,1,0.3,1] } }
}

export default function ProcessTimeline(){
  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="relative overflow-hidden rounded-[2rem] border border-zinc-800 bg-zinc-950/60 p-8 backdrop-blur-xl">
          <div className="absolute inset-y-8 left-12 w-px bg-gradient-to-b from-transparent via-zinc-500 to-transparent"></div>
          <div className="space-y-12">
            {steps.map((step,index)=>(
              <motion.div key={step.label} initial="hidden" whileInView="visible" viewport={{once:true, amount:0.3}} variants={item} className="relative pl-24 md:pl-32">
                <div className="absolute left-4 top-1 text-sm font-mono uppercase tracking-[0.3em] text-zinc-500">0{index+1}</div>
                <div className="absolute left-6 top-8 h-3 w-3 rounded-full bg-amber-500/20 shadow-[0_0_20px_rgba(212,175,55,0.18)]"></div>
                <div className="border-l border-zinc-800 pl-6">
                  <div className="text-xl font-serif text-white">{step.label}</div>
                  <p className="mt-3 max-w-2xl text-zinc-400">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
