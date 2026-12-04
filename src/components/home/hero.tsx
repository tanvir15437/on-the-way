import Image from "next/image"
import { BadgeCheck, CalendarDays, MapPin, MessageCircle, Package, Search } from "lucide-react"
import { AvatarPhoto, type DummyPerson } from "@/components/shared/avatar-photo"
import { ButtonLink } from "@/components/site/button-link"
import { Container } from "@/components/site/container"
import { navIcons, serviceKeys } from "@/components/site/nav-icons"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { cn } from "@/lib/utils"

type T = Dictionary["home"]["hero"]
type Services = Dictionary["nav"]["serviceItems"]

const proofPeople: DummyPerson[] = ["woman1", "man1", "man3", "woman2", "man2"]

/** Search bar under the hero. A real GET form; results need an account, so it goes to log in. */
export function SearchBar({ t, services, locale }: { t: T["search"]; services: Services; locale: Locale }) {
  const fields = [
    { name: "from", label: t.from, value: t.fromValue, icon: MapPin },
    { name: "to", label: t.to, value: t.toValue, icon: MapPin },
    { name: "when", label: t.when, value: t.whenValue, icon: CalendarDays },
  ]
  return (
    <form action={href(locale, "login")} className="rounded-xl border bg-card p-2 shadow-sm">
      <fieldset>
        <legend className="sr-only">{t.label}</legend>
        <div className="grid grid-cols-2 gap-1 p-1 md:flex">
          {serviceKeys.map((key, i) => {
            const Icon = navIcons[key]
            return (
              <label
                key={key}
                className="relative inline-flex min-h-tap cursor-pointer items-center gap-2 rounded-md px-3 text-14 leading-tight font-medium text-muted-foreground transition-colors hover:text-foreground has-checked:bg-surface has-checked:text-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring"
              >
                <input type="radio" name="service" value={key} defaultChecked={i === 0} className="sr-only" />
                <Icon aria-hidden className="size-4" />
                {services[key].title}
              </label>
            )
          })}
        </div>
      </fieldset>
      <div className="mt-1 grid gap-2 md:grid-cols-[1fr_1fr_1fr_auto]">
        {fields.map(({ name, label, value, icon: Icon }) => (
          <label key={name} className="flex min-h-14 items-center gap-3 rounded-lg border px-3 focus-within:border-foreground/40">
            <Icon aria-hidden className="size-5 shrink-0 text-muted-foreground" />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-12 text-muted-foreground">{label}</span>
              <input name={name} defaultValue={value} className="w-full bg-transparent font-medium outline-none" />
            </span>
          </label>
        ))}
        <button
          type="submit"
          className="inline-flex min-h-14 items-center justify-center gap-2 rounded-lg bg-primary px-6 font-medium text-primary-foreground hover:bg-primary/90"
        >
          <Search aria-hidden className="size-4" /> {t.submit}
        </button>
      </div>
      <p className="px-2 pt-2 pb-1 text-12 text-muted-foreground">{t.note}</p>
    </form>
  )
}

/** Photo with floating product cards (references: Neatenn, Pointer). Dummy photo + data. */
function HeroVisual({ c }: { c: T["card"] }) {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-lg lg:max-w-none">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl border sm:aspect-[5/5] lg:aspect-[4/5]">
        <Image
          src="/images/dummy/hero-travel.jpg"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 40vw, 90vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/50 via-transparent to-transparent" />
      </div>

      {/* message toast */}
      <div className="absolute top-4 -left-2 flex max-w-64 items-center gap-3 rounded-lg border bg-card p-3 shadow-lg shadow-black/5 sm:-left-8">
        <AvatarPhoto who="man3" size={36} />
        <div className="min-w-0">
          <p className="flex items-center gap-1 text-12 font-semibold">
            <MessageCircle className="size-3.5 text-primary" /> {c.messageFrom}
          </p>
          <p className="truncate text-12 text-muted-foreground">{c.message}</p>
        </div>
      </div>

      {/* seat chip */}
      <div className="absolute top-24 -right-2 rounded-md border bg-card px-3 py-2 text-12 font-semibold shadow-lg shadow-black/5 sm:-right-6">
        <span className="mr-1.5 inline-block size-2 rounded-full bg-success" />
        {c.seats}
      </div>

      {/* trip card */}
      <div className="absolute right-3 -bottom-6 left-3 rounded-xl border bg-card p-4 shadow-xl shadow-black/10 sm:right-auto sm:-left-8 sm:w-80">
        <div className="flex items-center gap-3">
          <AvatarPhoto who="man1" size={40} />
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1 text-14 font-semibold">
              {c.name} <BadgeCheck className="size-4 text-primary" />
            </p>
            <p className="text-12 text-muted-foreground">{c.verified}</p>
          </div>
          <span className="rounded-md bg-primary-soft px-2 py-1 text-12 font-semibold text-primary">{c.action}</span>
        </div>
        <div className="mt-3 rounded-lg bg-surface p-3">
          <p className="font-semibold">{c.route}</p>
          <p className="text-12 text-muted-foreground">{c.time}</p>
          <p className="mt-2 flex items-center gap-1.5 text-12">
            <Package className="size-3.5 text-primary" /> {c.note}
          </p>
        </div>
      </div>
    </div>
  )
}

export function Hero({ t, services, locale }: { t: T; services: Services; locale: Locale }) {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* faint grid, fades out (SaaS hero texture) */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] [mask-image:radial-gradient(70%_60%_at_30%_0%,#000,transparent)] bg-[size:48px_48px] opacity-60"
      />
      <Container className="pt-10 pb-12 md:pt-16 lg:pt-20 lg:pb-16">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-md border bg-card px-2.5 py-1 text-12 font-medium">
              <BadgeCheck aria-hidden className="size-4 text-primary" />
              {t.badge}
            </p>
            <h1 id="hero-title" className="mt-5 type-display text-balance">
              {t.title}
            </h1>
            <p className="mt-5 max-w-xl type-body-lg text-muted-foreground">{t.subtitle}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={href(locale, "register")}>{t.ctaPrimary}</ButtonLink>
              <ButtonLink href={href(locale, "howItWorks")} variant="outline" arrow={false}>
                {t.ctaSecondary}
              </ButtonLink>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <div className="flex -space-x-2">
                {proofPeople.map((p) => (
                  <AvatarPhoto key={p} who={p} size={36} className="border-2 border-background" />
                ))}
              </div>
              <p className="text-14 text-muted-foreground">{t.proof}</p>
            </div>
          </div>
          <HeroVisual c={t.card} />
        </div>

        <div className={cn("mt-16 lg:mt-20")}>
          <SearchBar t={t.search} services={services} locale={locale} />
        </div>
      </Container>
    </section>
  )
}
