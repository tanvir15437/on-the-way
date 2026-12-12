"use client"

import { useEffect, useRef, useState } from "react"
import type { Locale } from "@/i18n/config"
import { formatNumber, formatTaka } from "@/lib/money"
import { cn } from "@/lib/utils"

/**
 * Dashboard charts, drawn as plain SVG/HTML (dataviz skill: thin marks, recessive grid,
 * hover + keyboard readout, a table for screen readers). Colours come from the site tokens;
 * the four service hues are the validated categorical slots 1–4.
 */

/** Width of a box, kept in sync with ResizeObserver (starts at `initial` for the server render). */
function useWidth<T extends HTMLElement>(initial: number) {
  const ref = useRef<T>(null)
  const [width, setWidth] = useState(initial)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, width] as const
}

/** Monotone cubic path through points (no overshoot, so the line never dips below a real value). */
function monotonePath(pts: [number, number][]) {
  const n = pts.length
  if (n < 2) return ""
  const dx = pts.slice(1).map((p, i) => p[0] - pts[i][0])
  const dy = pts.slice(1).map((p, i) => p[1] - pts[i][1])
  const m = dx.map((d, i) => dy[i] / d)
  const t = [m[0], ...m.slice(1).map((s, i) => (s * m[i] <= 0 ? 0 : (3 * (dx[i] + dx[i + 1])) / ((2 * dx[i + 1] + dx[i]) / m[i] + (dx[i + 1] + 2 * dx[i]) / s))), m[n - 2]]
  let d = `M${pts[0][0]},${pts[0][1]}`
  for (let i = 0; i < n - 1; i++) {
    const h = dx[i] / 3
    d += ` C${pts[i][0] + h},${pts[i][1] + h * t[i]} ${pts[i + 1][0] - h},${pts[i + 1][1] - h * t[i + 1]} ${pts[i + 1][0]},${pts[i + 1][1]}`
  }
  return d
}

/** Rounds a max up to a tidy axis top (1, 2, 2.5, 5 × 10ⁿ) and returns 4 equal steps. */
function niceTicks(max: number) {
  const raw = max / 4
  const pow = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 2.5, 5, 10].map((s) => s * pow).find((s) => s >= raw) ?? raw
  return [0, 1, 2, 3, 4].map((i) => i * step)
}

/** Earnings by month: one series, so no legend; crosshair + readout on hover, arrow keys move it. */
export function AreaChart({ labels, values, series, locale }: { labels: string[]; values: number[]; series: string; locale: Locale }) {
  const [ref, width] = useWidth<HTMLDivElement>(640)
  const [active, setActive] = useState<number | null>(null)
  const height = 240
  const pad = { top: 12, right: 20, bottom: 28, left: 52 }
  const ticks = niceTicks(Math.max(...values))
  const top = ticks[ticks.length - 1]
  const w = Math.max(width - pad.left - pad.right, 10)
  const h = height - pad.top - pad.bottom
  const x = (i: number) => pad.left + (i * w) / (values.length - 1)
  const y = (v: number) => pad.top + h - (v / top) * h
  const pts = values.map((v, i) => [x(i), y(v)] as [number, number])
  const line = monotonePath(pts)
  const area = `${line} L${x(values.length - 1)},${pad.top + h} L${x(0)},${pad.top + h} Z`
  const every = width < 480 ? 2 : 1 // thin the month labels on phones

  function pick(clientX: number, el: SVGSVGElement) {
    const r = el.getBoundingClientRect()
    const i = Math.round(((clientX - r.left - pad.left) / w) * (values.length - 1))
    setActive(Math.min(values.length - 1, Math.max(0, i)))
  }

  return (
    <div ref={ref} className="relative">
      <svg
        width={width}
        height={height}
        role="img"
        aria-label={series}
        tabIndex={0}
        className="block touch-pan-y outline-none focus-visible:rounded-card focus-visible:ring-3 focus-visible:ring-ink/15"
        onPointerMove={(e) => pick(e.clientX, e.currentTarget)}
        onPointerLeave={() => setActive(null)}
        onFocus={() => setActive((a) => a ?? values.length - 1)}
        onBlur={() => setActive(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setActive((a) => Math.max(0, (a ?? 0) - 1))
          if (e.key === "ArrowRight") setActive((a) => Math.min(values.length - 1, (a ?? -1) + 1))
        }}
      >
        <defs>
          <linearGradient id="earn-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--ink)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="var(--ink)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((tk) => (
          <g key={tk}>
            <line x1={pad.left} x2={pad.left + w} y1={y(tk)} y2={y(tk)} stroke="var(--line)" />
            <text x={pad.left - 10} y={y(tk)} dy="0.32em" textAnchor="end" className="fill-body text-12 tabular-nums">
              {formatNumber(tk, locale)}
            </text>
          </g>
        ))}
        {labels.map((label, i) =>
          i % every === 0 ? (
            <text key={label} x={x(i)} y={height - 6} textAnchor="middle" className="fill-body text-12">
              {label}
            </text>
          ) : null,
        )}
        <path d={area} fill="url(#earn-fill)" />
        <path d={line} fill="none" stroke="var(--ink)" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        {active !== null && (
          <g aria-hidden>
            <line x1={x(active)} x2={x(active)} y1={pad.top} y2={pad.top + h} stroke="var(--ink)" strokeOpacity={0.25} />
            <circle cx={x(active)} cy={y(values[active])} r={5} fill="var(--ink)" stroke="white" strokeWidth={2} />
          </g>
        )}
      </svg>

      {active !== null && (
        <div
          aria-live="polite"
          className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 rounded-card bg-white px-3 py-2 shadow-lg ring-1 ring-black/[0.06]"
          style={{ left: Math.min(Math.max(x(active), 70), width - 70) }}
        >
          <p className="text-16 font-semibold whitespace-nowrap text-ink tabular-nums">{formatTaka(values[active] * 100, locale)}</p>
          <p className="flex items-center gap-1.5 text-12 text-body">
            <span aria-hidden className="h-0.5 w-3 rounded-full bg-ink" /> {series} · {labels[active]}
          </p>
        </div>
      )}

      <table className="sr-only">
        <caption>{series}</caption>
        <tbody>
          {labels.map((label, i) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>{formatTaka(values[i] * 100, locale)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/**
 * Bookings by status: one horizontal bar per status (labels never collide, even in a narrow card),
 * value at the end of each row, the largest in ink and the rest in a light ink tint. Rows take hover and focus.
 */
export function StatusBars({ items, locale }: { items: { label: string; value: number }[]; locale: Locale }) {
  const max = Math.max(...items.map((i) => i.value))
  return (
    <ul className="grid gap-3">
      {items.map((item) => {
        const lead = item.value === max
        return (
          <li
            key={item.label}
            tabIndex={0}
            title={`${item.label}: ${formatNumber(item.value, locale)}`}
            className="group grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)_2rem] items-center gap-3 rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ink/15"
          >
            <span className="truncate text-14 text-body">{item.label}</span>
            <span className="h-7 overflow-hidden rounded-r-[4px]">
              <span
                className={cn("block h-full rounded-r-[4px] transition-[filter] group-hover:brightness-90", lead ? "bg-ink" : "bg-ink/20")}
                style={{ width: `${Math.max((item.value / max) * 100, 2)}%` }}
              />
            </span>
            <span className="text-right text-14 font-semibold text-ink tabular-nums">{formatNumber(item.value, locale)}</span>
          </li>
        )
      })}
    </ul>
  )
}

/** Categorical slots 1–4 (validated: CVD ΔE ≥ 11.8 on white). Pale on white, so the legend always carries text. */
export const serviceColors = ["#257de0", "#f47230", "#00b894", "#f2a600"]

/** Completed by service: a half donut with 2px gaps, total in the middle, legend chips with counts below. */
export function ServiceGauge({ items, totalLabel, locale }: { items: { label: string; value: number }[]; totalLabel: string; locale: Locale }) {
  const total = items.reduce((a, b) => a + b.value, 0)
  const r = 90
  const stroke = 26
  const cx = 120
  const cy = 112
  const gap = 0.025 // radians, about 2px at this radius
  const sweeps = items.map((item) => (item.value / total) * Math.PI)
  const starts = sweeps.map((_, i) => Math.PI + sweeps.slice(0, i).reduce((a, b) => a + b, 0))
  const arcs = items.map((item, i) => {
    const a0 = starts[i] + (i === 0 ? 0 : gap / 2)
    const a1 = starts[i] + sweeps[i] - (i === items.length - 1 ? 0 : gap / 2)
    const p = (a: number) => `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`
    return { ...item, color: serviceColors[i], d: `M${p(a0)} A${r},${r} 0 0 1 ${p(a1)}` }
  })

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 240 132" className="w-full max-w-72" role="img" aria-label={`${totalLabel}: ${formatNumber(total, locale)}`}>
        {arcs.map((a) => (
          <path key={a.label} d={a.d} fill="none" stroke={a.color} strokeWidth={stroke} strokeLinecap="butt">
            <title>{`${a.label}: ${formatNumber(a.value, locale)}`}</title>
          </path>
        ))}
        <text x={cx} y={cy - 14} textAnchor="middle" className="fill-ink font-display text-40 font-semibold tabular-nums">
          {formatNumber(total, locale)}
        </text>
        <text x={cx} y={cy + 12} textAnchor="middle" className="fill-body text-14">
          {totalLabel}
        </text>
      </svg>
      <ul className="mt-5 flex flex-wrap justify-center gap-2">
        {arcs.map((a) => (
          <li key={a.label} className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-14 text-ink">
            <span aria-hidden className="size-2.5 rounded-full" style={{ background: a.color }} />
            {a.label}
            <span className="font-semibold tabular-nums">{formatNumber(a.value, locale)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
