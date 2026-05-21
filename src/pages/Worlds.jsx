import PageTransition from '../components/motion/PageTransition'
import RevealOnScroll from '../components/motion/RevealOnScroll'
import GlassCard from '../components/ui/GlassCard'
import { worlds } from '../data/content'

function Worlds() {
  return (
    <PageTransition>
      <section>
        <p className="section-heading text-xs text-cyan-100/80">Worlds</p>
        <h1 className="mt-3 font-display text-4xl text-white md:text-5xl">Frontier Regions</h1>
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-3">
        {worlds.map((world, index) => (
          <RevealOnScroll key={world.title} delay={index * 0.1}>
            <GlassCard className="overflow-hidden p-0">
              <div className="relative h-44 overflow-hidden">
                <img
                  src="/assets/aeon-background.png"
                  alt={world.title}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent" />
              </div>
              <div className="p-5">
                <p className="font-display text-xs uppercase tracking-[0.24em] text-cyan-100/75">
                  Sector {index + 1}
                </p>
                <h2 className="mt-2 font-display text-2xl text-white">{world.title}</h2>
                <p className="mt-2 text-lg text-slate-200/85">{world.description}</p>
              </div>
            </GlassCard>
          </RevealOnScroll>
        ))}
      </section>
    </PageTransition>
  )
}

export default Worlds
