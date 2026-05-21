import PageTransition from '../components/motion/PageTransition'
import RevealOnScroll from '../components/motion/RevealOnScroll'
import GlowButton from '../components/ui/GlowButton'
import { editions } from '../data/content'

function Editions() {
  return (
    <PageTransition>
      <section>
        <p className="section-heading text-xs text-cyan-100/80">Editions</p>
        <h1 className="mt-3 font-display text-4xl text-white md:text-5xl">Choose Your Loadout</h1>
      </section>

      <section className="mt-8 grid gap-5 md:grid-cols-3">
        {editions.map((edition, index) => (
          <RevealOnScroll key={edition.tier} delay={index * 0.08}>
            <article className="glass-panel rounded-2xl p-6">
              <p className="font-display text-xs uppercase tracking-[0.24em] text-cyan-100/80">{edition.tier}</p>
              <h2 className="mt-3 font-display text-4xl text-white">{edition.price}</h2>
              <ul className="mt-4 space-y-2 text-lg text-slate-200/85">
                {edition.perks.map((perk) => (
                  <li key={perk}>- {perk}</li>
                ))}
              </ul>
              <GlowButton className="mt-6 w-full">Pre-Order</GlowButton>
            </article>
          </RevealOnScroll>
        ))}
      </section>
    </PageTransition>
  )
}

export default Editions
