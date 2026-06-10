import React from 'react'
import { motion } from 'framer-motion'

const quote = `"AuraPlumb transformed our project's approach to water. Their systems are invisible, precise, and utterly refined."`;

export default function Testimonials(){
  return (
    <div className="max-w-3xl mx-auto text-center">
      <motion.blockquote initial={{opacity:0, y:12}} whileInView={{opacity:1, y:0}} viewport={{once:true}} className="glass-card p-8 rounded-2xl border border-zinc-800">
        <p className="text-zinc-100 italic">{quote}</p>
        <footer className="mt-4 text-sm text-zinc-400">— Sofia Laurent, Interior Designer</footer>
      </motion.blockquote>
    </div>
  )
}
