import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const container = { hidden:{opacity:0}, show:{opacity:1, transition:{staggerChildren:0.12}} }
const item = { hidden:{y:12, opacity:0}, show:{y:0, opacity:1, transition:{duration:0.7, ease:[0.16,1,0.3,1]}} }

export default function Hero(){
  return (
    <section className="relative overflow-hidden pt-8">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-zinc-950 via-transparent to-zinc-900 opacity-60"></div>
      <div className="absolute inset-0 -z-20">
        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1549187774-b4e9b0445b94?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=')] bg-cover bg-center opacity-12"></div>
      </div>

      <motion.div variants={container} initial="hidden" animate="show" className="container mx-auto px-6 md:px-12 lg:px-24 min-h-[60vh] flex items-center">
        <div className="max-w-3xl">
          <motion.h1 variants={item} className="font-serif text-4xl md:text-6xl leading-tight tracking-tight text-white">
            <span className="text-gradient">Invisible Luxury.</span>
            <span className="block"> Masterful Engineering.</span>
          </motion.h1>
          <motion.p variants={item} className="mt-6 text-zinc-300 max-w-2xl">Bespoke plumbing systems and architectural fixture installations designed for the world’s finest residences.</motion.p>
          <motion.div variants={item} className="mt-8 flex items-center gap-4">
            <a href="#" className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-zinc-800 to-zinc-900 px-6 py-3 text-sm font-medium text-white shadow-md hover:scale-[1.01] transition-transform"> 
              <span className="text-sm">Request Consultation</span>
            </a>
            <a href="#portfolio" className="text-sm text-zinc-300 inline-flex items-center gap-2 hover:text-white transition-colors">
              View Portfolio <ArrowRight className="ml-1" size={16} />
            </a>
          </motion.div>
        </div>
      </motion.div>

      <div className="pointer-events-none absolute -right-52 top-10 w-96 h-96 rounded-full bg-[rgba(212,175,55,0.06)] filter blur-3xl animate-pulse opacity-40 mix-blend-screen"></div>
      <div className="pointer-events-none absolute left-10 bottom-6 w-72 h-72 rounded-full bg-[rgba(34,197,94,0.03)] filter blur-2xl opacity-30 mix-blend-screen"></div>
    </section>
  )
}
