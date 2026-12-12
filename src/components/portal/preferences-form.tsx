"use client"

import { useId, useMemo, useState } from "react"
import Link from "next/link"
import { Check, Info, RotateCcw } from "lucide-react"
import { toast } from "sonner"
import { Panel } from "@/components/portal/stat-strip"
import { PillButton } from "@/components/site/kit"
import { navIcons, serviceKeys, type ServiceKey } from "@/components/site/nav-icons"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { formatNumber } from "@/lib/money"
import { areaCity, areaKeys, dayKeys, notifyKeys, rank, routeKeys, timeKeys, useStoredPrefs, type Prefs } from "@/lib/match"
import { cn } from "@/lib/utils"

type PT = Dictionary["portal"]["prefs"]
type MT = Dictionary["portal"]["match"]
type F = Dictionary["portal"]["forYou"]
type Services = Dictionary["nav"]["serviceItems"]

/** Adds or removes one value, keeping the original order of `all`. */
function toggleIn<K extends string>(list: K[], value: K, all: readonly K[]) {
  return list.includes(value) ? list.filter((x) => x !== value) : all.filter((x) => list.includes(x) || x === value)
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-14 font-medium transition-colors",
        on ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:bg-paper",
      )}
    >
      {on && <Check aria-hidden className="size-3.5" strokeWidth={3} />}
      {children}
    </button>
  )
}

function ServicePicker({ value, onChange, services }: { value: ServiceKey[]; onChange: (v: ServiceKey[]) => void; services: Services }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {serviceKeys.map((k) => {
        const Icon = navIcons[k]
        const on = value.includes(k)
        return (
          <label
            key={k}
            className={cn(
              "flex cursor-pointer items-center gap-3 rounded-card border p-3 transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ink/10",
              on ? "border-ink bg-paper" : "border-line hover:bg-paper",
            )}
          >
            <input type="checkbox" checked={on} onChange={() => onChange(toggleIn(value, k, serviceKeys))} className="size-4.5 accent-ink" />
            <Icon aria-hidden className="size-4 text-ink" />
            <span className="text-16 font-medium text-ink">{services[k].title}</span>
          </label>
        )
      })}
    </div>
  )
}

/** Reads the saved preferences and remounts the form whenever they change, so it always starts from them. */
export function PreferencesForm(props: { t: PT; m: MT; f: F; services: Services; forYouHref: string; locale: Locale }) {
  const [prefs, save] = useStoredPrefs()
  return <Form key={JSON.stringify(prefs)} initial={prefs} save={save} {...props} />
}

function Form({
  initial,
  save,
  t,
  m,
  f,
  services,
  forYouHref,
  locale,
}: {
  initial: Prefs
  save: (p: Prefs | null) => void
  t: PT
  m: MT
  f: F
  services: Services
  forYouHref: string
  locale: Locale
}) {
  const [draft, setDraft] = useState(initial)
  const id = useId()
  const set = <K extends keyof Prefs>(key: K) => (value: Prefs[K]) => setDraft((d) => ({ ...d, [key]: value }))
  const dirty = JSON.stringify(draft) !== JSON.stringify(initial)
  const posts = useMemo(() => rank(f.posts, draft, "offers").length, [f.posts, draft])
  const people = useMemo(() => rank(f.people, draft, "needs").length, [f.people, draft])

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        save(draft)
        toast.success(t.saved)
      }}
      className="grid grid-cols-1 gap-6 xl:grid-cols-3"
    >
      <div className="grid min-w-0 content-start gap-6 xl:col-span-2">
        <Panel title={t.offers.title} caption={t.offers.caption}>
          <ServicePicker value={draft.offers} onChange={set("offers")} services={services} />
        </Panel>
        <Panel title={t.needs.title} caption={t.needs.caption}>
          <ServicePicker value={draft.needs} onChange={set("needs")} services={services} />
        </Panel>

        <Panel title={t.where.title} caption={t.where.caption}>
          <div className="grid gap-5">
            {(["barishal", "dhaka"] as const).map((city) => (
              <div key={city} role="group" aria-label={`${t.where.areas}: ${m.cities[city]}`}>
                <p className="text-14 font-medium text-ink">
                  {t.where.areas} · {m.cities[city]}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {areaKeys
                    .filter((a) => areaCity[a] === city)
                    .map((a) => (
                      <Chip key={a} on={draft.areas.includes(a)} onClick={() => set("areas")(toggleIn(draft.areas, a, areaKeys))}>
                        {m.areas[a]}
                      </Chip>
                    ))}
                </div>
              </div>
            ))}
            <div role="group" aria-label={t.where.routes}>
              <p className="text-14 font-medium text-ink">{t.where.routes}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {routeKeys.map((r) => (
                  <Chip key={r} on={draft.routes.includes(r)} onClick={() => set("routes")(toggleIn(draft.routes, r, routeKeys))}>
                    {m.routes[r]}
                  </Chip>
                ))}
              </div>
            </div>
          </div>
        </Panel>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Panel title={t.when.title}>
            <div className="grid gap-5">
              <div role="group" aria-label={t.when.days}>
                <p className="text-14 font-medium text-ink">{t.when.days}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {dayKeys.map((d) => (
                    <Chip key={d} on={draft.days.includes(d)} onClick={() => set("days")(toggleIn(draft.days, d, dayKeys))}>
                      {m.days[d]}
                    </Chip>
                  ))}
                </div>
              </div>
              <div role="group" aria-label={t.when.times}>
                <p className="text-14 font-medium text-ink">{t.when.times}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {timeKeys.map((x) => (
                    <Chip key={x} on={draft.times.includes(x)} onClick={() => set("times")(toggleIn(draft.times, x, timeKeys))}>
                      {m.times[x]}
                    </Chip>
                  ))}
                </div>
              </div>
            </div>
          </Panel>
          <Panel title={t.price.title} caption={t.price.caption}>
            <label className="flex items-center gap-3">
              <span className="sr-only">{t.price.title}</span>
              <input
                type="number"
                min={0}
                step={50}
                value={draft.minPrice}
                onChange={(e) => set("minPrice")(Math.max(0, Number(e.target.value) || 0))}
                className="h-14 w-40 rounded-card border border-line bg-white px-4 font-display text-32 font-semibold text-ink tabular-nums outline-none focus-visible:border-ink focus-visible:ring-3 focus-visible:ring-ink/10"
              />
              <span className="text-16 font-medium text-body">{t.price.label}</span>
            </label>
          </Panel>
        </div>

        <Panel title={t.suggest.title}>
          <div className="grid gap-5">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p id={`${id}-me`} className="text-16 font-medium text-ink">
                  {t.suggest.me}
                </p>
                <p id={`${id}-me-desc`} className="text-14 text-body">
                  {t.suggest.meDesc}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={draft.suggestMe}
                aria-labelledby={`${id}-me`}
                aria-describedby={`${id}-me-desc`}
                onClick={() => set("suggestMe")(!draft.suggestMe)}
                className={cn(
                  "relative h-7 w-12 shrink-0 rounded-full transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ink/20",
                  draft.suggestMe ? "bg-ink" : "bg-line",
                )}
              >
                <span
                  aria-hidden
                  className={cn("absolute top-1 left-1 size-5 rounded-full bg-white shadow-sm transition-transform duration-(--duration-base)", draft.suggestMe && "translate-x-5")}
                />
              </button>
            </div>
            <fieldset className="border-t border-line pt-5">
              <legend className="sr-only">{t.suggest.notify}</legend>
              <p aria-hidden className="text-16 font-medium text-ink">
                {t.suggest.notify}
              </p>
              <div className="mt-2 inline-flex flex-wrap gap-1 rounded-full bg-paper p-1">
                {notifyKeys.map((k) => (
                  <label
                    key={k}
                    className={cn(
                      "inline-flex h-9 cursor-pointer items-center rounded-full px-4 text-14 font-medium transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ink/15",
                      draft.notify === k ? "bg-white text-ink shadow-[0_1px_2px_rgb(0_0_0/0.08)]" : "text-body hover:text-ink",
                    )}
                  >
                    <input type="radio" name={`${id}-notify`} value={k} checked={draft.notify === k} onChange={() => set("notify")(k)} className="sr-only" />
                    {t.suggest.options[k]}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </Panel>
      </div>

      {/* live result + save */}
      <aside className="min-w-0 xl:sticky xl:top-6 xl:self-start">
        <section className="grid gap-5 rounded-tile bg-ink p-5 text-white sm:p-6">
          <h2 className="font-sans text-16 font-semibold text-white/80">{t.summary.title}</h2>
          <dl aria-live="polite" className="grid grid-cols-2 gap-3">
            <div className="flex flex-col-reverse rounded-card bg-white/10 p-4">
              <dt className="mt-1 text-14 text-white/75">{t.summary.posts}</dt>
              <dd className="font-display text-40 leading-none font-semibold tabular-nums">{formatNumber(posts, locale)}</dd>
            </div>
            <div className="flex flex-col-reverse rounded-card bg-white/10 p-4">
              <dt className="mt-1 text-14 text-white/75">{t.summary.people}</dt>
              <dd className="font-display text-40 leading-none font-semibold tabular-nums">{formatNumber(people, locale)}</dd>
            </div>
          </dl>
          <div className="flex flex-wrap items-center gap-3">
            <PillButton type="submit" tone="light">
              {t.save}
            </PillButton>
            <button
              type="button"
              onClick={() => {
                save(null)
                toast(t.saved)
              }}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-14 font-medium text-white/80 hover:text-white"
            >
              <RotateCcw aria-hidden className="size-4" /> {t.reset}
            </button>
          </div>
          {!dirty && (
            <Link href={forYouHref} className="text-14 font-semibold text-white underline underline-offset-4">
              {t.summary.see} →
            </Link>
          )}
          <p className="flex gap-2 border-t border-white/15 pt-4 text-12 text-white/70">
            <Info aria-hidden className="mt-0.5 size-3.5 shrink-0" /> {t.local}
          </p>
        </section>
      </aside>
    </form>
  )
}
