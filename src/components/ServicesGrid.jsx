import React from 'react'
import { Droplet, Shield, Settings, Sliders } from 'lucide-react'
import { motion } from 'framer-motion'

const services = [
  {title:'Architectural Fixtures', icon: Droplet, desc:'Spec-driven installations for premium fixtures.'},
  {title:'Smart Water Management', icon: Settings, desc:'Integrated systems for efficiency and control.'},
  {title:'Emergency Engineering', icon: Shield, desc:'Rapid response with engineered solutions.'},
  {title:'Bespoke Filtration Systems', icon: Sliders, desc:'Tailored water quality systems.'}
]

export default function ServicesGrid(){
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {services.map(s=>{
        const Icon = s.icon
        return (
          <motion.article whileHover={{y:-6, boxShadow:'0 20px 40px rgba(0,0,0,0.6)'}} transition={{type:'spring', stiffness:200}} key={s.title} className="glass-card rounded-2xl p-6 border border-zinc-800">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-zinc-900/40 border border-zinc-800">
                <Icon className="text-zinc-100" />
              </div>
              <div>
                <h3 className="font-medium text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-zinc-300">{s.desc}</p>
              </div>
            </div>
          </motion.article>
        )
      })}
    </div>
  )
}
