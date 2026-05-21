import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import PageTransition from '../components/motion/PageTransition'

function Home() {
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const heroY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 220])
  const heroScale = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [1, 1] : [1, 1.1])

  return (
    <PageTransition>
      <section className="relative ml-[calc(50%-50vw)] mr-[calc(50%-50vw)] min-h-screen w-screen overflow-hidden">
        <motion.img
          src="/assets/aeon-design-shot.png"
          alt="Aeon hero"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ y: heroY, scale: heroScale }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020919]/20 via-[#061a44]/15 to-[#01040d]/70" />
        {!shouldReduceMotion && (
          <div className="pointer-events-none absolute inset-0">
            {[...Array(64)].map((_, i) => (
              <motion.span
                key={i}
                className="absolute h-[2px] w-[2px] rounded-full bg-cyan-100/70"
                style={{
                  left: `${(i * 13) % 100}%`,
                  top: `${(i * 29) % 100}%`,
                }}
                animate={{ y: [0, -20, 0], opacity: [0.2, 0.85, 0.2] }}
                transition={{
                  duration: 3 + (i % 3),
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.1,
                }}
              />
            ))}
          </div>
        )}

        <div className="absolute inset-x-0 top-[52%] hidden -translate-y-1/2 md:block">
          <div className="text-center font-display font-bold uppercase leading-[0.86] tracking-[0.02em] text-transparent">
            <p className="bg-gradient-to-b from-[#09101f] to-[#1a3f78] bg-clip-text text-[7vw]">
              Enter The
            </p>
            <p className="bg-gradient-to-b from-[#09101f] to-[#1a3f78] bg-clip-text text-[7.7vw]">
              Unknown
            </p>
          </div>
        </div>

        <div className="absolute bottom-[8.2%] left-1/2 flex -translate-x-1/2 flex-col items-center">
          <p className="font-display text-[8px] uppercase tracking-[0.28em] text-cyan-100/90">
            Explore Abandoned Worlds
          </p>
          <p className="mt-2 text-center font-display text-[8px] uppercase tracking-[0.22em] text-white/75">
            Find Survive Time Anomaly
          </p>
        </div>

        <motion.aside
          className="absolute bottom-[13%] left-[3.6%] hidden w-[180px] rounded-xl border border-cyan-100/30 bg-[#1f3557]/55 p-2 backdrop-blur-sm md:block"
          whileHover={{ y: -4 }}
        >
          <div className="overflow-hidden rounded-md border border-cyan-100/20">
            <img src="/assets/aeon-design-shot.png" alt="Trailer preview" className="h-20 w-full object-cover" />
          </div>
          <div className="mt-2 flex gap-1.5">
            <button className="flex flex-1 items-center justify-center gap-1.5 rounded-sm bg-[#f2a216] px-2 py-1 font-display text-[8px] uppercase tracking-[0.2em] text-white">
              <img
                src="/assets/steam-back.png"
                alt="Steam"
                className="h-3 w-3 rounded-[2px] object-cover"
              />
              Buy on Steam
            </button>
            <button className="w-8 rounded-sm bg-slate-800/80 text-[10px] text-cyan-100">+</button>
          </div>
        </motion.aside>

      </section>

    </PageTransition>
  )
}

export default Home
