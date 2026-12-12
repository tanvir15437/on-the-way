import type { Metadata } from "next"
import Image from "next/image"
import { BadgeCheck, Bike, Bus, CalendarDays, Car, Lock, MapPin, MessageCircle, Ship, Star } from "lucide-react"
import { FinalCta } from "@/components/home/final-cta"
import { SearchBar } from "@/components/home/popular"
import { AvatarPhoto, dummyPhotos, type DummyPerson } from "@/components/shared/avatar-photo"
import { GhostPillLink, HomeHeading, PageContainer, PillLink } from "@/components/site/kit"
import { PageHero } from "@/components/site/page-hero"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import { getDictionary, getLocale, type Dictionary } from "@/i18n/dictionaries"
import { formatNumber, formatTaka } from "@/lib/money"
import { cn } from "@/lib/utils"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary()
  return { title: t.findPage.title, description: t.findPage.subtitle }
}

type F = Dictionary["findPage"]
type Trip = F["trips"]["items"][number]
type Worker = F["workers"]["items"][number]

const modeIcons = { launch: Ship, bus: Bus, bike: Bike, car: Car } as const
// DUMMY people until real members come from the API.
const tripPeople: DummyPerson[] = ["man1", "man3", "woman2", "man2", "woman1", "man3"]
const workerPeople: DummyPerson[] = ["woman1", "man2", "man3", "woman2"]

/** Same pill as the board: messaging opens after log in. */
function LockedMessage({ label, className }: { label: string; className?: string }) {
  return (
    <span className={cn("inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white text-14 font-medium text-ink", className)}>
      <Lock className="size-4" /> <MessageCircle className="size-4" /> {label}
    </span>
  )
}

function TripCard({ trip, who, f, locale }: { trip: Trip; who: DummyPerson; f: F; locale: Locale }) {
  const mode = trip.mode as keyof typeof modeIcons
  const Icon = modeIcons[mode]
  return (
    <li className="flex flex-col gap-6 rounded-tile bg-paper p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <AvatarPhoto who={who} size={40} />
          <p className="flex items-center gap-1 font-semibold text-ink">
            {trip.name} <BadgeCheck className="size-4" />
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3 py-1 text-12 font-medium text-ink">
          <Icon className="size-3.5" /> {f.modes[mode]}
        </span>
      </div>

      {/* route: from → to on a short line */}
      <div className="relative grid gap-3 pl-6">
        <span className="absolute top-2.5 bottom-2.5 left-[5px] w-px bg-ink/20" />
        <p className="relative text-20 font-semibold text-ink">
          <span className="absolute top-1/2 -left-6 size-[11px] -translate-y-1/2 rounded-full border-2 border-ink bg-paper" />
          {trip.from}
        </p>
        <p className="relative text-20 font-semibold text-ink">
          <span className="absolute top-1/2 -left-6 size-[11px] -translate-y-1/2 rounded-full bg-ink" />
          {trip.to}
        </p>
      </div>

      <div className="mt-auto grid gap-4">
        <p className="flex items-center gap-2 text-14 text-body">
          <CalendarDays className="size-4" /> {trip.when}
        </p>
        <div className="flex items-end justify-between gap-3 border-t border-line pt-4">
          <span className="rounded-full bg-white px-3 py-1 text-12 font-medium text-ink">{trip.tag}</span>
          <span className="font-display text-24 leading-none font-semibold whitespace-nowrap text-ink tabular-nums lg:text-32">{formatTaka(trip.price * 100, locale)}</span>
        </div>
        <LockedMessage label={f.message} />
      </div>
    </li>
  )
}

function WorkerCard({ worker, who, f, verified, locale }: { worker: Worker; who: DummyPerson; f: F; verified: string; locale: Locale }) {
  return (
    <li className="flex flex-col rounded-tile bg-paper p-2">
      <div className="relative aspect-[4/3] overflow-hidden rounded-card sm:aspect-[4/5]">
        <Image src={dummyPhotos[who]} alt="" fill sizes="(min-width: 1024px) 18rem, (min-width: 640px) 45vw, 95vw" className="object-cover" />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-12 font-semibold text-ink backdrop-blur">
          <BadgeCheck className="size-3.5" /> {verified}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="text-20 font-semibold tracking-heading text-ink">{worker.name}</h3>
          <p className="text-16 text-ink">{worker.skill}</p>
          <p className="mt-1 flex items-center gap-1.5 text-14 text-body">
            <MapPin className="size-3.5 shrink-0" /> {worker.area}
          </p>
        </div>
        <p className="flex items-center gap-1.5 text-14 text-ink">
          <Star className="size-4 fill-ink" />
          <span className="font-semibold">{formatNumber(worker.rating, locale)}</span>
          <span className="text-body">· {f.workers.jobs.replace("{n}", formatNumber(worker.jobs, locale))}</span>
        </p>
        <LockedMessage label={f.message} className="mt-auto" />
      </div>
    </li>
  )
}

/**
 * Find: trips and workers on one page (no dropdown). Inner-page hero, the search card,
 * three trips in view and the rest blurred behind log in, then verified workers, then the join card.
 * Everything here is sample data until the API exists; messaging needs an account.
 */
export default async function FindPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const f = t.findPage
  const b = t.home.board
  const shown = f.trips.items.slice(0, 3)
  const locked = f.trips.items.slice(3)

  return (
    <div className="bg-white">
      <PageHero id="find-title" kicker={f.eyebrow} title={f.title} subtitle={f.subtitle} photo="/images/dummy/city-day.jpg">
        <PillLink href="#trips" tone="light">
          {t.nav.findItems.trips.title}
        </PillLink>
        <GhostPillLink href="#workers" tone="dark">
          {t.nav.findItems.workers.title}
        </GhostPillLink>
      </PageHero>

      <section aria-label={t.home.hero.search.label} className="pt-12 lg:pt-16">
        <PageContainer>
          <SearchBar t={t.home.hero.search} services={t.nav.serviceItems} locale={locale} />
        </PageContainer>
      </section>

      {/* trips */}
      <section id="trips" aria-labelledby="trips-title" className="scroll-mt-24 py-12 lg:py-16">
        <PageContainer>
          <HomeHeading id="trips-title" kicker={f.trips.eyebrow} title={f.trips.title} subtitle={f.trips.subtitle} />

          <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-14 lg:gap-5">
            {shown.map((trip, i) => (
              <TripCard key={`${trip.name}-${trip.when}`} trip={trip} who={tripPeople[i]} f={f} locale={locale} />
            ))}
          </ul>

          {/* the rest: blurred, behind log in */}
          <div className="mt-5 grid grid-cols-1 overflow-hidden rounded-tile bg-paper">
            <ul aria-hidden className="divide-y divide-line self-start px-6 blur-[3px] select-none [grid-area:1/1]">
              {locked.map((trip, i) => (
                <li key={`${trip.name}-${trip.when}`} className="flex items-center gap-4 py-5">
                  <AvatarPhoto who={tripPeople[3 + i]} size={40} />
                  <p className="min-w-0 flex-1 truncate font-semibold text-ink">
                    {trip.from} → {trip.to}
                  </p>
                  <p className="hidden font-semibold text-ink tabular-nums sm:block">{formatTaka(trip.price * 100, locale)}</p>
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-center bg-paper/70 p-4 [grid-area:1/1] md:p-6">
              <div className="flex w-full max-w-3xl flex-col items-center gap-5 rounded-card bg-white p-5 text-center shadow-lg shadow-black/5 lg:flex-row lg:text-left">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white">
                  <Lock aria-hidden className="size-5" />
                </span>
                <div className="flex-1">
                  <p className="font-semibold text-ink">{b.lockedTitle}</p>
                  <p className="mt-1 text-14 text-body">{b.lockedDesc}</p>
                </div>
                <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                  <PillLink href={href(locale, "register")}>{b.register}</PillLink>
                  <GhostPillLink href={href(locale, "login")}>{b.login}</GhostPillLink>
                </div>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* workers */}
      <section id="workers" aria-labelledby="workers-title" className="scroll-mt-24 py-12 lg:py-16">
        <PageContainer>
          <HomeHeading id="workers-title" kicker={f.workers.eyebrow} title={f.workers.title} subtitle={f.workers.subtitle} />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5">
            {f.workers.items.map((w, i) => (
              <WorkerCard key={w.name} worker={w} who={workerPeople[i]} f={f} verified={t.home.hero.card.verified} locale={locale} />
            ))}
          </ul>
        </PageContainer>
      </section>

      <FinalCta t={t.home.finalCta} locale={locale} />
    </div>
  )
}
