import PageTransition from '../components/motion/PageTransition'
import RevealOnScroll from '../components/motion/RevealOnScroll'

const storyBeats = [
  'A failed gravity experiment fractures the stars into unstable corridors.',
  'Outpost worlds begin phasing in and out of time, leaving survivors stranded.',
  'You are one of the few Navigators who can track a stable path through the anomalies.',
  'Every mission into the unknown pushes you closer to the origin of the Aeon gate.',
]

function Story() {
  return (
    <PageTransition>
      <section className="rounded-2xl border border-cyan-100/15 bg-slate-950/30 px-6 py-12 md:px-10">
        <p className="section-heading text-xs text-cyan-100/80">Story</p>
        <h1 className="mt-3 font-display text-4xl text-white md:text-5xl">The Last Stable Timeline</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-200/90">
          Aeon follows a lone explorer sent through collapsing sectors where reality loops, rewinds, and diverges.
        </p>
      </section>

      <section className="relative mt-10 space-y-6 border-l border-cyan-200/20 pl-5 md:pl-8">
        {storyBeats.map((beat, index) => (
          <RevealOnScroll key={beat} delay={index * 0.08}>
            <article className="glass-panel relative rounded-xl p-5">
              <span className="absolute -left-[29px] top-7 h-3 w-3 rounded-full bg-cyan-200 shadow-glow md:-left-[41px]" />
              <p className="font-display text-xs uppercase tracking-[0.24em] text-cyan-100/75">
                Chapter {index + 1}
              </p>
              <p className="mt-2 text-lg text-slate-100">{beat}</p>
            </article>
          </RevealOnScroll>
        ))}
      </section>
    </PageTransition>
  )
}

export default Story
