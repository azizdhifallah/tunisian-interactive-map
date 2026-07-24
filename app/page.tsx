import { MousePointerClick, Sparkles } from 'lucide-react'
import { TunisiaEventMap } from '@/components/tunisia-event-map'
import { GOV_EVENTS } from '@/lib/events'

export default function Page() {
  return (
    <main className="neon-grid relative min-h-screen overflow-hidden">
      {/* Ambient vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 80% at 50% -10%, oklch(0.72 0.25 350 / 0.16), transparent 55%), radial-gradient(90% 70% at 50% 110%, oklch(0.83 0.16 195 / 0.14), transparent 55%)',
        }}
      />

      <div className="relative mx-auto flex max-w-6xl flex-col px-4 py-10 sm:py-14">
        {/* Header */}
        <header className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-glow-cyan backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Summer 2026 · Premium Series
          </span>

          <h1 className="mt-5 text-balance font-display text-4xl leading-none text-glow-pink sm:text-6xl">
            <span className="animate-flicker">NEON</span> TUNISIA
          </h1>

          <p className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
            {'24 governorates. 24 headline events. Hover any state to fire up its'}{' '}
            <span className="text-glow-yellow">Vegas-style billboard</span> and see what&apos;s
            playing this summer.
          </p>

          <p className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
            <MousePointerClick className="h-4 w-4 text-accent" aria-hidden="true" />
            Hover on desktop · tap on mobile
          </p>
        </header>

        {/* Map */}
        <section className="mt-8 sm:mt-10" aria-label="Tunisia premium events map">
          <TunisiaEventMap />
        </section>

        {/* Stats strip */}
        <section className="mx-auto mt-12 grid w-full max-w-2xl grid-cols-3 gap-3">
          {[
            { label: 'Governorates', value: '24' },
            { label: 'Premium Events', value: `${GOV_EVENTS.length}` },
            { label: 'Summer Nights', value: '31' },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-border bg-card/50 p-4 text-center backdrop-blur"
            >
              <div className="font-display text-2xl text-glow-cyan sm:text-3xl">{s.value}</div>
              <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                {s.label}
              </div>
            </div>
          ))}
        </section>

        <footer className="mx-auto mt-12 text-center text-xs text-muted-foreground">
          Map data © geoBoundaries · Built for the neon summer circuit.
        </footer>
      </div>
    </main>
  )
}
