import { motion } from 'framer-motion'
import PageTransition from '../components/motion/PageTransition'
import RevealOnScroll from '../components/motion/RevealOnScroll'
import { newsPosts } from '../data/content'

function News() {
  return (
    <PageTransition>
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="section-heading text-xs text-cyan-100/80">News</p>
          <h1 className="mt-3 font-display text-4xl text-white md:text-5xl">Transmission Feed</h1>
        </div>
        <div className="flex gap-2 text-xs uppercase tracking-[0.22em]">
          <button className="rounded border border-cyan-100/35 bg-cyan-300/10 px-3 py-2 text-cyan-100">All</button>
          <button className="rounded border border-cyan-100/20 px-3 py-2 text-slate-200 hover:bg-white/10">Devlogs</button>
          <button className="rounded border border-cyan-100/20 px-3 py-2 text-slate-200 hover:bg-white/10">Updates</button>
        </div>
      </section>

      <section className="mt-8 grid gap-4">
        {newsPosts.map((post, index) => (
          <RevealOnScroll key={post.title} delay={index * 0.08}>
            <motion.article
              className="glass-panel rounded-xl p-6"
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <p className="font-display text-xs uppercase tracking-[0.24em] text-cyan-100/80">{post.tag}</p>
              <h2 className="mt-2 font-display text-2xl text-white">{post.title}</h2>
              <p className="mt-2 text-lg text-slate-200/85">{post.excerpt}</p>
            </motion.article>
          </RevealOnScroll>
        ))}
      </section>
    </PageTransition>
  )
}

export default News
