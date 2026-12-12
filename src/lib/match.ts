"use client"

import { useCallback, useMemo, useSyncExternalStore } from "react"
import { serviceKeys, type ServiceKey } from "@/components/site/nav-icons"

/**
 * DEMO matching. The real ranking will come from the API; this only shows the idea on the page:
 * a post or person scores on service, place (area or route), day, time and price, and every point
 * it gets is listed as a plain reason, so the member can see why something was suggested.
 */

export const areaKeys = ["nathullabad", "bandRoad", "sadarRoad", "kawnia", "rupatoli", "mirpur", "dhanmondi", "uttara"] as const
export const areaCity: Record<AreaKey, "barishal" | "dhaka"> = {
  nathullabad: "barishal",
  bandRoad: "barishal",
  sadarRoad: "barishal",
  kawnia: "barishal",
  rupatoli: "barishal",
  mirpur: "dhaka",
  dhanmondi: "dhaka",
  uttara: "dhaka",
}
export const routeKeys = ["bslDhk", "dhkBsl", "bslPtk", "bslKhl"] as const
export const dayKeys = ["weekday", "weekend"] as const
export const timeKeys = ["morning", "afternoon", "evening"] as const
export const notifyKeys = ["instant", "daily", "off"] as const

export type AreaKey = (typeof areaKeys)[number]
export type RouteKey = (typeof routeKeys)[number]
export type DayKey = (typeof dayKeys)[number]
export type TimeKey = (typeof timeKeys)[number]

export type Prefs = {
  offers: ServiceKey[]
  needs: ServiceKey[]
  areas: AreaKey[]
  routes: RouteKey[]
  days: DayKey[]
  times: TimeKey[]
  minPrice: number
  suggestMe: boolean
  notify: (typeof notifyKeys)[number]
}

/** The demo member's starting preferences (matches the profile: Barishal, goes to Dhaka at weekends). */
export const defaultPrefs: Prefs = {
  offers: ["send", "ride", "tasks"],
  needs: ["flat", "tasks"],
  areas: ["nathullabad", "bandRoad", "sadarRoad", "mirpur"],
  routes: ["bslDhk", "dhkBsl"],
  days: ["weekend"],
  times: ["morning", "evening"],
  minPrice: 150,
  suggestMe: true,
  notify: "instant",
}

/** Anything that can be matched: a post someone made, or a person offering a service. */
export type Matchable = { service: string; area: string; route: string; day: string; time: string; price: number; age?: number; rating?: number }
export type Reason = { kind: "service" | "need" | "area" | "route" | "day" | "time" | "price"; value: string }
export type Scored<T> = { item: T; score: number; reasons: Reason[] }

/**
 * Score 5–97. `by` says which list the service must be in: posts need what you OFFER, people offer what you NEED.
 * Returns null when the service doesn't fit at all.
 */
export function scoreMatch<T extends Matchable>(item: T, prefs: Prefs, by: "offers" | "needs"): Scored<T> | null {
  const service = item.service as ServiceKey
  if (!prefs[by].includes(service)) return null
  const reasons: Reason[] = [{ kind: by === "offers" ? "service" : "need", value: service }]
  let score = 40
  if (item.area && prefs.areas.includes(item.area as AreaKey)) {
    score += 25
    reasons.push({ kind: "area", value: item.area })
  } else if (item.route && prefs.routes.includes(item.route as RouteKey)) {
    score += 25
    reasons.push({ kind: "route", value: item.route })
  }
  if (prefs.days.includes(item.day as DayKey)) {
    score += 12
    reasons.push({ kind: "day", value: item.day })
  }
  if (prefs.times.includes(item.time as TimeKey)) {
    score += 8
    reasons.push({ kind: "time", value: item.time })
  }
  if (by === "offers") {
    if (item.price >= prefs.minPrice) {
      score += 6
      reasons.push({ kind: "price", value: "" })
    } else score -= 15
  }
  // small tie-breakers, not shown as reasons: fresh posts, well-rated people
  if (item.age !== undefined) score += item.age <= 60 ? 5 : item.age <= 300 ? 3 : 0
  if (item.rating !== undefined) score += Math.round(Math.max(0, item.rating - 4) * 10)
  return { item, score: Math.max(5, Math.min(97, score)), reasons }
}

export function rank<T extends Matchable>(items: T[], prefs: Prefs, by: "offers" | "needs") {
  return items
    .map((i) => scoreMatch(i, prefs, by))
    .filter((x): x is Scored<T> => x !== null)
    .sort((a, b) => b.score - a.score)
}

// ---- stored in this browser until the API exists -------------------------------------------------

const KEY = "otw_match_prefs"
const EVENT = "otw-prefs"

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb)
  window.addEventListener(EVENT, cb)
  return () => {
    window.removeEventListener("storage", cb)
    window.removeEventListener(EVENT, cb)
  }
}

/** Only known values survive, so an old or edited entry can't break the page. */
function clean(raw: unknown): Prefs {
  const r = (raw && typeof raw === "object" ? raw : {}) as Partial<Record<keyof Prefs, unknown>>
  const list = <K extends string>(v: unknown, allowed: readonly K[], fallback: K[]) =>
    Array.isArray(v) ? (v.filter((x) => (allowed as readonly unknown[]).includes(x)) as K[]) : fallback
  return {
    offers: list(r.offers, serviceKeys, defaultPrefs.offers),
    needs: list(r.needs, serviceKeys, defaultPrefs.needs),
    areas: list(r.areas, areaKeys, defaultPrefs.areas),
    routes: list(r.routes, routeKeys, defaultPrefs.routes),
    days: list(r.days, dayKeys, defaultPrefs.days),
    times: list(r.times, timeKeys, defaultPrefs.times),
    minPrice: typeof r.minPrice === "number" && r.minPrice >= 0 ? r.minPrice : defaultPrefs.minPrice,
    suggestMe: typeof r.suggestMe === "boolean" ? r.suggestMe : defaultPrefs.suggestMe,
    notify: (notifyKeys as readonly unknown[]).includes(r.notify) ? (r.notify as Prefs["notify"]) : defaultPrefs.notify,
  }
}

/** Saved preferences (defaults on the server and before anything is saved) and a setter that saves. */
export function useStoredPrefs() {
  const raw = useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(KEY),
    () => null,
  )
  const prefs = useMemo(() => {
    if (!raw) return defaultPrefs
    try {
      return clean(JSON.parse(raw))
    } catch {
      return defaultPrefs
    }
  }, [raw])
  const save = useCallback((next: Prefs | null) => {
    if (next) window.localStorage.setItem(KEY, JSON.stringify(next))
    else window.localStorage.removeItem(KEY)
    window.dispatchEvent(new Event(EVENT))
  }, [])
  return [prefs, save] as const
}
