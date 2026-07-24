'use client'

import { Calendar, Clock, MapPin, Sparkles, Ticket } from 'lucide-react'
import { NEON_HEX, type GovEvent } from '@/lib/events'

const GLOW: Record<GovEvent['color'], string> = {
  pink: 'oklch(0.72 0.25 350 / 0.55)',
  cyan: 'oklch(0.83 0.16 195 / 0.55)',
  yellow: 'oklch(0.89 0.18 100 / 0.5)',
  green: 'oklch(0.82 0.2 150 / 0.5)',
  orange: 'oklch(0.76 0.2 45 / 0.5)',
  purple: 'oklch(0.68 0.22 300 / 0.55)',
}

/** Row of blinking marquee bulbs, Vegas-style */
function MarqueeBulbs({ color, count = 14 }: { color: string; count?: number }) {
  return (
    <div className="flex items-center justify-between px-1">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full"
          style={{
            backgroundColor: color,
            boxShadow: `0 0 6px ${color}`,
            animation: `marquee-blink 1s ease-in-out ${(i % 4) * 0.18}s infinite`,
          }}
        />
      ))}
    </div>
  )
}

export function EventBillboard({ gov }: { gov: GovEvent }) {
  const color = NEON_HEX[gov.color]
  const glow = GLOW[gov.color]

  return (
    <div className="animate-billboard-in w-[280px] select-none sm:w-[320px]">
      {/* Billboard panel */}
      <div
        className="relative rounded-xl border bg-card/95 p-3 backdrop-blur-md"
        style={{
          borderColor: color,
          boxShadow: `0 0 0 1px ${color}, 0 0 22px ${glow}, 0 0 60px ${glow}, inset 0 0 22px oklch(0 0 0 / 0.5)`,
        }}
      >
        {/* Top marquee */}
        <MarqueeBulbs color={color} />

        {/* Premium ribbon */}
        <div className="mt-2 flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em]"
            style={{
              color: 'var(--background)',
              backgroundColor: color,
              boxShadow: `0 0 12px ${glow}`,
            }}
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Premium
          </span>
          <span
            className="text-[10px] font-semibold uppercase tracking-[0.2em]"
            style={{ color }}
          >
            {gov.event.category}
          </span>
        </div>

        {/* Title */}
        <h3
          className="mt-2 text-pretty font-display text-xl leading-tight"
          style={{
            color,
            textShadow: `0 0 6px ${glow}, 0 0 20px ${glow}`,
          }}
        >
          {gov.event.title}
        </h3>
        <p className="mt-1 text-pretty text-xs leading-relaxed text-muted-foreground">
          {gov.event.tagline}
        </p>

        {/* Details */}
        <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
          <div className="col-span-2 flex items-center gap-2 text-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color }} aria-hidden="true" />
            <dd className="truncate">{gov.event.venue}</dd>
          </div>
          <div className="flex items-center gap-2 text-foreground">
            <Calendar className="h-3.5 w-3.5 shrink-0" style={{ color }} aria-hidden="true" />
            <dd>{gov.event.date}</dd>
          </div>
          <div className="flex items-center gap-2 text-foreground">
            <Clock className="h-3.5 w-3.5 shrink-0" style={{ color }} aria-hidden="true" />
            <dd>{gov.event.time}</dd>
          </div>
        </dl>

        {/* CTA */}
        <div className="mt-3 flex items-center justify-between border-t border-border pt-2.5">
          <span className="flex items-center gap-1.5 text-sm font-bold" style={{ color }}>
            <Ticket className="h-4 w-4" aria-hidden="true" />
            {gov.event.price}
          </span>
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
            {gov.name}
          </span>
        </div>

        {/* Bottom marquee */}
        <div className="mt-2">
          <MarqueeBulbs color={color} />
        </div>
      </div>
    </div>
  )
}
