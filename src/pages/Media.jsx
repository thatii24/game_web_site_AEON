import { motion } from 'framer-motion'
import PageTransition from '../components/motion/PageTransition'
import RevealOnScroll from '../components/motion/RevealOnScroll'
import GlowButton from '../components/ui/GlowButton'
import { mediaShots } from '../data/content'

function Media() {
  return (
    <PageTransition>
      <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <RevealOnScroll className="overflow-hidden rounded-2xl border border-cyan-100/15">
          <div className="relative aspect-video">
            <img src="/assets/aeon-background.png" alt="Trailer" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
            <GlowButton className="absolute bottom-5 left-5">Play Trailer</GlowButton>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={0.12} className="glass-panel rounded-2xl p-6">
          <p className="section-heading text-xs text-cyan-100/80">Media Kit</p>
          <h1 className="mt-3 font-display text-4xl text-white">Screens and Visuals</h1>
          <p className="mt-4 text-lg text-slate-200/85">
            Download official screenshots, logos, and key art for press and creator coverage.
          </p>
        </RevealOnScroll>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-2">
        {mediaShots.map((shot, index) => (
          <RevealOnScroll key={`${shot}-${index}`} delay={index * 0.06}>
            <motion.div className="overflow-hidden rounded-xl border border-cyan-100/15" whileHover={{ scale: 1.02 }}>
              <img src={shot} alt={`Aeon still ${index + 1}`} className="h-56 w-full object-cover" />
            </motion.div>
          </RevealOnScroll>
        ))}
      </section>
    </PageTransition>
  )
}

export default Media
