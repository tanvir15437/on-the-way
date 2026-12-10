import { CalendarDays, Lock, MapPin, Navigation } from "lucide-react"
import { PageContainer, PillButton } from "@/components/site/kit"
import { navIcons, serviceKeys } from "@/components/site/nav-icons"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { cn } from "@/lib/utils"

type Search = Dictionary["home"]["hero"]["search"]
type Services = Dictionary["nav"]["serviceItems"]

/**
 * Search card. A real GET form; results need an account, so it goes to log in.
 * Service tabs on top, then one rounded bar of fields that ends in the same pill button as the rest of the site.
 */
export function SearchBar({ t, services, locale }: { t: Search; services: Services; locale: Locale }) {
  const fields = [
    { name: "from", label: t.from, value: t.fromValue, icon: MapPin },
    { name: "to", label: t.to, value: t.toValue, icon: Navigation },
    { name: "when", label: t.when, value: t.whenValue, icon: CalendarDays },
  ]
  return (
    <form action={href(locale, "login")} className="rounded-tile bg-white p-3 shadow-[0_1px_3px_rgb(0_0_0/0.04),0_8px_24px_-14px_rgb(0_0_0/0.14)] ring-1 ring-black/[0.05] sm:p-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <fieldset className="min-w-0">
          <legend className="sr-only">{t.label}</legend>
          <div className="grid grid-cols-2 gap-1 rounded-card bg-paper p-1 md:inline-flex md:rounded-full">
            {serviceKeys.map((key, i) => {
              const Icon = navIcons[key]
              return (
                <label
                  key={key}
                  className="relative inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-3 text-center text-14 leading-tight md:px-4 font-medium text-body transition-colors hover:text-ink has-checked:bg-ink has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-ink"
                >
                  <input type="radio" name="service" value={key} defaultChecked={i === 0} className="sr-only" />
                  <Icon aria-hidden className="size-4" />
                  {services[key].title}
                </label>
              )
            })}
          </div>
        </fieldset>
        <p className="flex items-center gap-1.5 px-1 text-14 text-body">
          <Lock aria-hidden className="size-3.5 shrink-0" /> {t.note}
        </p>
      </div>

      <div className="mt-3 flex flex-col gap-1 rounded-card border border-line p-1.5 md:flex-row md:py-2 md:pr-2.5 md:items-center md:gap-0 md:rounded-full">
        {fields.map(({ name, label, value, icon: Icon }, i) => (
          <label
            key={name}
            className={cn(
              "group/field relative flex min-w-0 flex-1 cursor-text items-center gap-3 rounded-full px-3 py-2 transition-colors hover:bg-paper focus-within:bg-paper",
              i > 0 &&
                "md:before:absolute md:before:top-1/2 md:before:left-0 md:before:h-8 md:before:w-px md:before:-translate-y-1/2 md:before:bg-line md:hover:before:opacity-0 md:focus-within:before:opacity-0",
            )}
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-paper text-ink transition-colors group-hover/field:bg-white group-focus-within/field:bg-white">
              <Icon aria-hidden className="size-4.5" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-12 font-medium text-body">{label}</span>
              <input name={name} defaultValue={value} className="w-full bg-transparent text-16 font-semibold text-ink outline-none" />
            </span>
          </label>
        ))}
        {/* same pill as every main button; a bit taller and with more room on the right */}
        <PillButton type="submit" className="mt-1 min-h-12 justify-between gap-6 pr-1.5 pl-6 md:mt-0 md:ml-3">
          {t.submit}
        </PillButton>
      </div>
    </form>
  )
}

/**
 * Search, then a moving strip of routes and tasks in light grey pills
 * (reference: Aquora's "We work with 500+ companies" logo row).
 * The second copy is aria-hidden; reduced-motion users get a still, wrapped list.
 */
export function Popular({
  t,
  search,
  services,
  locale,
}: {
  t: Dictionary["home"]["routes"]
  search: Search
  services: Services
  locale: Locale
}) {
  const list = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-3 pr-3">
      {t.items.map((item) => (
        <li
          key={item}
          className="inline-flex h-16 items-center gap-2.5 rounded-full bg-paper px-7 text-18 font-semibold whitespace-nowrap text-ink"
        >
          <MapPin aria-hidden className="size-5" />
          {item}
        </li>
      ))}
    </ul>
  )

  return (
    <section aria-labelledby="popular-title" className="pt-12 pb-6 lg:pt-16 lg:pb-8">
      <PageContainer>
        <SearchBar t={search} services={services} locale={locale} />

        <h2 id="popular-title" className="font-sans mt-16 text-center text-18 font-medium text-ink lg:mt-20">
          {t.title}
        </h2>
        <div className="mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex w-max animate-marquee motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center">
            {list(false)}
            <div className="motion-reduce:hidden">{list(true)}</div>
          </div>
        </div>
      </PageContainer>
    </section>
  )
}
