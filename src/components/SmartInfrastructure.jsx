import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Activity } from 'lucide-react'

const items = [
  {title:'Acoustic Leak Detection AI', detail:'Predictive sensing that isolates minute pressure anomalies with a quiet intelligence.'},
  {title:'Automated Thermal Calibration', detail:'Adaptive temperature regulation keeps systems balanced across luxury environments.'},
  {title:'Purification Analytics', detail:'Real-time clarity reporting for complete confidence in every drop.'}
]

const cards = [
  {title:'Acoustic Leak Detection AI', metric:'0.2 dB', label:'Detects whispers beneath the surface.'},
  {title:'Automated Thermal Calibration', metric:'72°F', label:'Maintains bespoke temperature gradients.'},
  {title:'Purification Analytics', metric:'99.98%', label:'Refined clarity for wellness spaces.'}
]

export default function SmartInfrastructure(){
  const [active, setActive] = useState(0)

  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr] items-start">
          <div className="glass-card relative overflow-hidden rounded-[2rem] border border-zinc-800/80 p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.08),transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(34,197,94,0.06),transparent_35%)] pointer-events-none" />
            <div className="relative z-10 space-y-8">
              <div className="flex items-center gap-4 text-zinc-200">
                <div className="rounded-2xl bg-zinc-900/60 px-4 py-2 text-xs uppercase tracking-[0.3em]">Smart Water Living</div>
                <Activity size={20} className="text-amber-200/80" />
              </div>
              <div className="space-y-4">
                <div className="text-3xl font-serif text-white">Live dashboard preview</div>
                <p className="max-w-2xl text-zinc-400">An ambient view of system health, clarity metrics, and calibration rhythm that feels calm, responsive, and meticulously controlled.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {cards.map((card,index)=>((
                  <motion.div key={card.title} animate={{opacity: active === index ? 1 : 0.4, scale: active === index ? 1.02 : 1}} transition={{duration:0.5}} className="rounded-3xl bg-zinc-950/80 border border-zinc-800 p-5">
                    <div className="text-sm uppercase tracking-[0.32em] text-zinc-500">{card.title.split(' ')[0]}</div>
                    <div className="mt-3 text-3xl font-semibold text-white">{card.metric}</div>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">{card.label}</p>
                  </motion.div>
                )))}
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="text-sm uppercase tracking-[0.3em] text-amber-200/80">Intelligent Infrastructure</div>
            <div className="space-y-4 rounded-[2rem] border border-zinc-800 bg-zinc-950/70 p-6 backdrop-blur-xl">
              {items.map((item,index)=>(
                <motion.button key={item.title} onMouseEnter={() => setActive(index)} onClick={() => setActive(index)} whileHover={{scale:1.01}} className={`group w-full rounded-3xl border px-6 py-5 text-left transition-all ${active === index ? 'border-amber-500/40 bg-zinc-900/70 shadow-[0_20px_60px_rgba(212,175,55,0.08)]' : 'border-zinc-800 bg-zinc-950/70'}`}>
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-base font-semibold text-white">{item.title}</p>
                      <p className="mt-2 text-sm text-zinc-400">{item.detail}</p>
                    </div>
                    <ArrowRight className="text-amber-300/80 transition-transform group-hover:translate-x-1" size={20} />
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
