import React from 'react'
import { motion } from 'framer-motion'

const links = ['Services','Bespoke Projects','About','Contact']

export default function Navbar(){
  return (
    <motion.header initial={{y:-20, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.6}} className="fixed inset-x-4 top-6 z-50 rounded-2xl glass-card shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center text-sm font-serif text-zinc-100">AP</div>
          <div className="font-serif text-lg tracking-tight">AuraPlumb</div>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-200">
          {links.map(l=> (
            <a key={l} href="#" className="relative py-1 px-1 hover:text-white transition-colors">
              <span className="after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-gradient-to-r after:from-transparent after:via-zinc-200 after:to-transparent after:scale-x-0 after:transform after:origin-center hover:after:scale-x-100 after:transition-transform"></span>
              {l}
            </a>
          ))}
          <a href="#" className="ml-4 inline-block rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-100 hover:bg-zinc-800 transition-colors">Request Consultation</a>
        </nav>
        <div className="md:hidden">
          <button className="p-2 bg-zinc-900/40 rounded-md">Menu</button>
        </div>
      </div>
    </motion.header>
  )
}
