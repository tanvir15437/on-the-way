"use client"

import { useId, useState } from "react"
import { BadgeCheck, Camera, Clock, MapPin, Star } from "lucide-react"
import { toast } from "sonner"
import { AvatarPhoto } from "@/components/shared/avatar-photo"
import { PillButton } from "@/components/site/kit"
import { navIcons, serviceKeys, type ServiceKey } from "@/components/site/nav-icons"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { formatNumber } from "@/lib/money"
import { cn } from "@/lib/utils"

type Pr = Dictionary["portal"]["profile"]

const field =
  "w-full rounded-card border border-line bg-white px-4 text-16 text-ink outline-none placeholder:text-body/70 focus-visible:border-ink focus-visible:ring-3 focus-visible:ring-ink/10"

/**
 * Edit form next to a live preview of the public profile card: what you type shows up in the preview at once.
 * Saving is a demo toast until the API exists.
 */
export function ProfileEditor({
  t,
  name,
  services,
  rating,
  reviews,
  jobs,
  locale,
}: {
  t: Pr
  name: string
  services: Dictionary["nav"]["serviceItems"]
  rating: number
  reviews: number
  jobs: number
  locale: Locale
}) {
  const [fullName, setFullName] = useState(name)
  const [area, setArea] = useState(t.area)
  const [about, setAbout] = useState(t.about)
  const [offers, setOffers] = useState<ServiceKey[]>(t.services as ServiceKey[])
  const id = useId()
  const toggle = (k: ServiceKey) => setOffers((o) => (o.includes(k) ? o.filter((x) => x !== k) : serviceKeys.filter((x) => o.includes(x) || x === k)))
  const p = t.preview

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
      {/* preview */}
      <section aria-labelledby={`${id}-preview`} className="min-w-0 rounded-tile border border-line p-5 sm:p-6 xl:col-span-2">
        <h2 id={`${id}-preview`} className="font-sans text-20 font-semibold tracking-heading text-ink">
          {p.title}
        </h2>
        <div className="mt-6 rounded-tile bg-paper p-5">
          <div className="flex items-center gap-4">
            <AvatarPhoto who="man1" size={72} />
            <div className="min-w-0">
              <p className="truncate text-20 font-semibold text-ink">{fullName || "—"}</p>
              <p className="mt-0.5 inline-flex items-center gap-1.5 text-14 font-medium text-success">
                <BadgeCheck aria-hidden className="size-4" /> {p.verified}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-14 text-body">
                <MapPin aria-hidden className="size-3.5 shrink-0" /> <span className="truncate">{area || "—"}</span>
              </p>
            </div>
          </div>
          <dl className="mt-5 grid grid-cols-3 divide-x divide-line rounded-card bg-white py-3 text-center">
            {[
              { label: p.rating, value: formatNumber(rating, locale), star: true },
              { label: p.reviews.replace("{n}", "").trim(), value: formatNumber(reviews, locale) },
              { label: p.jobs.replace("{n}", "").trim(), value: formatNumber(jobs, locale) },
            ].map((s) => (
              <div key={s.label} className="flex flex-col-reverse px-1">
                <dt className="text-12 text-body">{s.label}</dt>
                <dd className="flex items-center justify-center gap-1 text-18 font-semibold text-ink tabular-nums">
                  {s.star && <Star aria-hidden className="size-4 fill-warning text-warning" />}
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-16 whitespace-pre-line text-ink">{about}</p>
          {offers.length > 0 && (
            <div className="mt-5">
              <p className="text-12 font-semibold tracking-wide text-body uppercase">{p.offers}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {offers.map((k) => {
                  const Icon = navIcons[k]
                  return (
                    <li key={k} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-14 font-medium text-ink">
                      <Icon aria-hidden className="size-3.5" /> {services[k].title}
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
          <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-4 text-14 text-body">
            <span className="inline-flex items-center gap-1.5">
              <Clock aria-hidden className="size-3.5" /> {p.response}
            </span>
            <span>
              {p.speaks}: {p.languages.join(", ")}
            </span>
            <span>{p.since}</span>
          </p>
        </div>
      </section>

      {/* form */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          toast.success(t.form.saved)
        }}
        className="grid min-w-0 content-start gap-5 rounded-tile border border-line p-5 sm:p-6 xl:col-span-3"
      >
        <div>
          <h2 className="font-sans text-20 font-semibold tracking-heading text-ink">{t.form.title}</h2>
          <p className="mt-0.5 text-14 text-body">{t.form.caption}</p>
        </div>
        <div className="flex items-center gap-4">
          <AvatarPhoto who="man1" size={56} />
          <button
            type="button"
            onClick={() => toast(t.form.saved)}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-14 font-medium text-ink transition-colors hover:bg-paper"
          >
            <Camera aria-hidden className="size-4" /> {t.form.photo}
          </button>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid gap-2">
            <span className="text-14 font-medium text-ink">{t.form.name}</span>
            <input value={fullName} onChange={(e) => setFullName(e.target.value)} autoComplete="name" className={cn(field, "h-12")} />
          </label>
          <label className="grid gap-2">
            <span className="text-14 font-medium text-ink">{t.form.area}</span>
            <input value={area} onChange={(e) => setArea(e.target.value)} className={cn(field, "h-12")} />
          </label>
        </div>
        <label className="grid gap-2">
          <span className="flex items-baseline justify-between gap-3">
            <span className="text-14 font-medium text-ink">{t.form.about}</span>
            <span aria-live="polite" className="text-12 text-body tabular-nums">
              {t.form.count.replace("{n}", formatNumber(about.length, locale))}
            </span>
          </span>
          <textarea value={about} onChange={(e) => setAbout(e.target.value)} maxLength={300} rows={4} className={cn(field, "resize-y py-3")} />
        </label>
        <fieldset>
          <legend className="text-14 font-medium text-ink">{t.form.services}</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {serviceKeys.map((k) => {
              const Icon = navIcons[k]
              const on = offers.includes(k)
              return (
                <label
                  key={k}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-card border p-3 transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ink/10",
                    on ? "border-ink bg-paper" : "border-line hover:bg-paper",
                  )}
                >
                  <input type="checkbox" checked={on} onChange={() => toggle(k)} className="size-4.5 accent-ink" />
                  <Icon aria-hidden className="size-4 text-ink" />
                  <span className="text-16 font-medium text-ink">{services[k].title}</span>
                </label>
              )
            })}
          </div>
        </fieldset>
        <div className="flex justify-end border-t border-line pt-5">
          <PillButton type="submit">{t.form.save}</PillButton>
        </div>
      </form>
    </div>
  )
}
