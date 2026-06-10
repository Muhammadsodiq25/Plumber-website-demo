import React from 'react'
import { motion } from 'framer-motion'

const articles = [
  {title:'The Aesthetics of Concealed Hydraulics', summary:'How hidden systems become design allies in modern residences.'},
  {title:'Sustainable Micro-Filtration in Modern Wellness Architecture', summary:'Elevating purity through thoughtful system design.'},
  {title:'Preserving Acoustic Silence in Tall Residences', summary:'Strategies for achieving total quiet in vertical luxury projects.'}
]

export default function FluidityJournal(){
  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-amber-200/80">The Fluidity Journal</p>
          <h2 className="mt-4 text-4xl font-serif text-white">Editorial insights for the refined systems client.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {articles.map(article=>(
            <motion.article key={article.title} initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{duration:0.75}} className="group overflow-hidden rounded-[2rem] bg-zinc-950/80 p-6">
              <div className="overflow-hidden rounded-3xl bg-zinc-900/70">
                <div className="h-52 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.1),transparent_45%),linear-gradient(180deg,rgba(255,255,255,0.08),transparent)] transition-transform duration-700 group-hover:scale-[1.02]"></div>
              </div>
              <div className="mt-6 space-y-3">
                <h3 className="text-xl font-semibold text-white">{article.title}</h3>
                <p className="text-sm leading-7 text-zinc-400">{article.summary}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
