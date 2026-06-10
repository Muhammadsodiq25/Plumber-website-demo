import React from 'react'
import { motion } from 'framer-motion'

const lines = [
  'Our Philosophy',
  'We believe mechanical engineering and water infrastructure should be treated as invisible architecture rather than manual labor.',
  'We believe water systems should be felt, never heard—quietly powering the world’s most sophisticated spaces.'
]

const fadeIn = {
  hidden: { opacity: 0, y: 20, color: '#9ca3af' },
  visible: i => ({
    opacity: 1,
    y: 0,
    color: '#f8fafc',
    transition: { delay: i * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  })
}

export default function ManifestoSection(){
  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{once:true}} className="space-y-8">
            <motion.h2 custom={0} variants={fadeIn} className="font-serif text-4xl md:text-5xl xl:text-6xl leading-tight tracking-tight text-zinc-100">{lines[0]}</motion.h2>
            <motion.p custom={1} variants={fadeIn} className="text-lg md:text-xl leading-9 text-zinc-300">{lines[1]}</motion.p>
            <motion.p custom={2} variants={fadeIn} className="text-lg md:text-xl leading-9 text-zinc-300">{lines[2]}</motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
