import React from 'react'
import { motion } from 'framer-motion'

const items = [
  {title:'Belgrave Residence', img:'https://images.unsplash.com/photo-1505691723518-36a0f3d4f1d6?q=80&w=1400&auto=format&fit=crop'},
  {title:'Cliffside Estate', img:'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1400&auto=format&fit=crop'},
  {title:'Riverside Villa', img:'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1400&auto=format&fit=crop'}
]

export default function Portfolio(){
  return (
    <div id="portfolio" className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-serif">Portfolio of Masterpieces</h2>
        <p className="text-sm text-zinc-400">Selected architectural installs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((it, i)=> (
          <motion.figure key={it.title} whileInView={{opacity:1, y:0}} initial={{opacity:0, y:12}} viewport={{once:true}} className="relative overflow-hidden rounded-2xl h-56 glass-card border border-zinc-800">
            <img src={it.img} alt={it.title} className="object-cover w-full h-full opacity-80" />
            <figcaption className="absolute left-6 bottom-6 text-white">
              <div className="font-medium">{it.title}</div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </div>
  )
}
