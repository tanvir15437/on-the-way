import { CalendarDays, MapPin, Search } from "lucide-react"
import { PageContainer } from "@/components/site/kit"
import { navIcons, serviceKeys } from "@/components/site/nav-icons"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"

type Search = Dictionary["home"]["hero"]["search"]
type Services = Dictionary["nav"]["serviceItems"]

/** Search card. A real GET form; results need an account, so it goes to log in. */
function SearchBar({ t, services, locale }: { t: Search; services: Services; locale: Locale }) {
  const fields = [
    { name: "from", label: t.from, value: t.fromValue, icon: MapPin },
    { name: "to", label: t.to, value: t.toValue, icon: MapPin },
    { name: "when", label: t.when, value: t.whenValue, icon: CalendarDays },
  ]
  return (
    <form action={href(locale, "login")} className="rounded-tile border border-line bg-white p-3 shadow-xl shadow-black/[0.04] sm:p-4">
      <fieldset>
        <legend className="sr-only">{t.label}</legend>
        <div className="flex gap-1 overflow-x-auto rounded-full bg-mint p-1 [scrollbar-width:none] md:inline-flex">
          {serviceKeys.map((key, i) => {
            const Icon = navIcons[key]
            return (
              <label
                key={key}
                className="relative inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-14 font-medium text-body transition-colors hover:text-ink has-checked:bg-ink has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-ink"
              >
                <input type="radio" name="service" value={key} defaultChecked={i === 0} className="sr-only" />
                <Icon aria-hidden className="size-4" />
                {services[key].title}
              </label>
            )
          })}
        </div>
      </fieldset>
      <div className="mt-3 grid gap-2 md:grid-cols-[1fr_1fr_1fr_auto]">
        {fields.map(({ name, label, value, icon: Icon }) => (
          <label
            key={name}
            className="flex min-h-15 items-center gap-3 rounded-card border border-line px-4 transition-colors focus-within:border-ink"
          >
            <Icon aria-hidden className="size-5 shrink-0 text-body" />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-12 text-body">{label}</span>
              <input name={name} defaultValue={value} className="w-full bg-transparent font-medium text-ink outline-none" />
            </span>
          </label>
        ))}
        <button
          type="submit"
          className="inline-flex min-h-15 items-center justify-center gap-2 rounded-card bg-ink px-7 font-medium text-white transition-colors hover:bg-ink/90"
        >
          <Search aria-hidden className="size-4 text-vivid" /> {t.submit}
        </button>
      </div>
      <p className="px-1 pt-3 text-14 text-body">{t.note}</p>
    </form>
  )
}

/**
 * Search, then a moving strip of routes and tasks in mint pills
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
          className="inline-flex h-16 items-center gap-2.5 rounded-full border border-line bg-mint px-7 text-18 font-semibold whitespace-nowrap text-ink"
        >
          <MapPin aria-hidden className="size-5" />
          {item}
        </li>
      ))}
    </ul>
  )

  return (
    <section aria-labelledby="popular-title" className="pt-12 pb-16 lg:pt-16 lg:pb-24">
      <PageContainer>
        <SearchBar t={search} services={services} locale={locale} />

        <h2 id="popular-title" className="mt-16 text-center text-18 font-medium text-ink lg:mt-20">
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
