import { motion } from 'framer-motion'
import PageTransition from '../components/motion/PageTransition'
import RevealOnScroll from '../components/motion/RevealOnScroll'
import GlowButton from '../components/ui/GlowButton'

function Contact() {
  return (
    <PageTransition>
      <section className="mx-auto max-w-3xl">
        <RevealOnScroll>
          <div className="glass-panel rounded-2xl p-6 md:p-8">
            <p className="section-heading text-xs text-cyan-100/80">Contact</p>
            <h1 className="mt-3 font-display text-4xl text-white md:text-5xl">Join The Signal</h1>
            <p className="mt-3 text-lg text-slate-200/90">
              Reach out for support, creator partnerships, or press requests.
            </p>
            <form className="mt-7 grid gap-4">
              <input
                className="rounded-md border border-cyan-100/25 bg-slate-950/40 px-4 py-3 text-lg text-white placeholder:text-slate-300/60 focus:border-cyan-200/75 focus:outline-none"
                placeholder="Pilot Name"
              />
              <input
                className="rounded-md border border-cyan-100/25 bg-slate-950/40 px-4 py-3 text-lg text-white placeholder:text-slate-300/60 focus:border-cyan-200/75 focus:outline-none"
                placeholder="Comms Address"
              />
              <textarea
                rows={5}
                className="rounded-md border border-cyan-100/25 bg-slate-950/40 px-4 py-3 text-lg text-white placeholder:text-slate-300/60 focus:border-cyan-200/75 focus:outline-none"
                placeholder="Message"
              />
              <motion.div whileHover={{ x: 2 }} whileTap={{ scale: 0.99 }}>
                <GlowButton className="w-full">Transmit Message</GlowButton>
              </motion.div>
            </form>
          </div>
        </RevealOnScroll>
      </section>
    </PageTransition>
  )
}

export default Contact
