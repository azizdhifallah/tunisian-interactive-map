'use client'

import { geoMercator, geoPath } from 'd3-geo'
import { useMemo, useState } from 'react'
import useSWR from 'swr'
import { EventBillboard } from '@/components/event-billboard'
import { eventById, NEON_HEX, type GovEvent } from '@/lib/events'

const WIDTH = 620
const HEIGHT = 900

type Feature = {
  type: string
  properties: { shapeName: string }
  geometry: unknown
}
type GeoJSON = { type: string; features: Feature[] }

type Region = {
  id: string
  gov: GovEvent | undefined
  d: string
  cx: number
  cy: number
  color: string
}

const fetcher = (url: string) => fetch(url).then((r) => r.json() as Promise<GeoJSON>)

export function TunisiaEventMap() {
  const { data, isLoading } = useSWR<GeoJSON>('/data/tunisia-adm1.geojson', fetcher, {
    revalidateOnFocus: false,
  })

  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [pinnedId, setPinnedId] = useState<string | null>(null)
  const activeId = hoveredId ?? pinnedId

  const regions = useMemo<Region[]>(() => {
    if (!data) return []
    const projection = geoMercator().fitExtent(
      [
        [28, 28],
        [WIDTH - 28, HEIGHT - 28],
      ],
      data as never,
    )
    const path = geoPath(projection)
    return data.features
      .map((f) => {
        const gov = eventById.get(f.properties.shapeName)
        const d = path(f as never) ?? ''
        const [cx, cy] = path.centroid(f as never)
        return {
          id: f.properties.shapeName,
          gov,
          d,
          cx,
          cy,
          color: gov ? NEON_HEX[gov.color] : 'oklch(0.7 0.02 260)',
        }
      })
      .filter((r) => r.d)
  }, [data])

  const activeRegion = regions.find((r) => r.id === activeId)
  const activeGov = activeRegion?.gov

  function selectRegion(id: string) {
    setPinnedId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="relative w-full">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center">
        {/* Map stage */}
        <div
          className="relative w-full max-w-[520px]"
          style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
          onPointerLeave={() => setHoveredId(null)}
        >
          {isLoading && (
            <div className="absolute inset-0 grid place-items-center">
              <p className="animate-pulse font-display text-sm text-glow-cyan">Loading map…</p>
            </div>
          )}

          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid meet"
            role="group"
            aria-label="Interactive map of Tunisia's governorates. Hover or tap a governorate to reveal its premium summer event."
            className="overflow-visible"
          >
            {regions.map((r) => {
              const isActive = r.id === activeId
              const dimmed = activeId !== null && !isActive
              return (
                <path
                  key={r.id}
                  d={r.d}
                  tabIndex={0}
                  role="button"
                  aria-label={
                    r.gov
                      ? `${r.gov.name}: ${r.gov.event.title}`
                      : r.id
                  }
                  onPointerEnter={() => setHoveredId(r.id)}
                  onFocus={() => setHoveredId(r.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => selectRegion(r.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      selectRegion(r.id)
                    }
                  }}
                  style={{
                    fill: r.color,
                    fillOpacity: isActive ? 0.9 : dimmed ? 0.08 : 0.16,
                    stroke: r.color,
                    strokeWidth: isActive ? 2 : 1,
                    strokeOpacity: isActive ? 1 : dimmed ? 0.35 : 0.6,
                    filter: isActive ? `drop-shadow(0 0 10px ${r.color})` : 'none',
                    cursor: 'pointer',
                    transition:
                      'fill-opacity 0.22s ease, stroke-opacity 0.22s ease, stroke-width 0.22s ease, filter 0.22s ease',
                    outline: 'none',
                  }}
                />
              )
            })}

            {/* Centroid dots + labels */}
            {regions.map((r) => {
              const isActive = r.id === activeId
              return (
                <g key={`${r.id}-label`} pointerEvents="none">
                  <circle
                    cx={r.cx}
                    cy={r.cy}
                    r={isActive ? 3.4 : 2}
                    style={{
                      fill: r.color,
                      filter: `drop-shadow(0 0 5px ${r.color})`,
                      opacity: activeId && !isActive ? 0.35 : 1,
                      transition: 'opacity 0.22s ease',
                    }}
                  />
                  <text
                    x={r.cx}
                    y={r.cy - 7}
                    textAnchor="middle"
                    style={{
                      fill: isActive ? r.color : 'oklch(0.97 0.01 250)',
                      fontSize: isActive ? 15 : 11,
                      fontWeight: 700,
                      letterSpacing: '0.04em',
                      opacity: activeId && !isActive ? 0.25 : isActive ? 1 : 0.72,
                      textShadow: isActive ? `0 0 8px ${r.color}` : 'none',
                      transition: 'opacity 0.22s ease, font-size 0.22s ease',
                      textTransform: 'uppercase',
                    }}
                  >
                    {r.gov?.name ?? r.id}
                  </text>
                </g>
              )
            })}
          </svg>

          {/* Floating billboard (desktop) anchored near the governorate */}
          {activeRegion && activeGov && (
            <div
              className="pointer-events-none absolute z-20 hidden lg:block"
              style={{
                left: `${(activeRegion.cx / WIDTH) * 100}%`,
                top: `${(activeRegion.cy / HEIGHT) * 100}%`,
              }}
            >
              <div
                style={{
                  transform:
                    activeRegion.cy < HEIGHT * 0.45
                      ? 'translate(-50%, 24px)'
                      : 'translate(-50%, calc(-100% - 24px))',
                }}
              >
                <EventBillboard gov={activeGov} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Docked billboard (tablet & mobile) */}
      <div className="mt-6 flex justify-center lg:hidden">
        {activeGov ? (
          <EventBillboard gov={activeGov} />
        ) : (
          <p className="max-w-xs text-balance text-center text-sm text-muted-foreground">
            Tap a governorate to light up its headline premium summer event.
          </p>
        )}
      </div>
    </div>
  )
}
