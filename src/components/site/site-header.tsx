import Link from "next/link"
import { PillLink } from "@/components/site/kit"
import { Button } from "@/components/ui/button"
import { LanguageSwitch } from "@/components/shared/language-switch"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { DesktopNav } from "./desktop-nav"
import { HeaderShell } from "./header-shell"
import { Logo } from "./logo"
import { MobileMenu } from "./mobile-menu"
import type { NavData } from "./nav-types"

export function buildNav(locale: Locale, t: Dictionary): NavData {
  const n = t.nav
  const l = (key: Parameters<typeof href>[1]) => href(locale, key)
  return {
    label: n.label,
    brand: t.common.brand,
    services: {
      label: n.services,
      items: [
        { icon: "send", label: n.serviceItems.send.title, desc: n.serviceItems.send.desc, href: l("send") },
        { icon: "ride", label: n.serviceItems.ride.title, desc: n.serviceItems.ride.desc, href: l("ride") },
        { icon: "tasks", label: n.serviceItems.tasks.title, desc: n.serviceItems.tasks.desc, href: l("tasks") },
        { icon: "flat", label: n.serviceItems.flat.title, desc: n.serviceItems.flat.desc, href: l("flat") },
      ],
    },
    popular: {
      label: n.popular,
      items: [
        { label: n.popularItems.fan, href: l("catFan") },
        { label: n.popularItems.bazar, href: l("catBazar") },
        { label: n.popularItems.flat, href: l("catFlat") },
        { label: n.popularItems.route, href: l("routeDhakaBarishal") },
      ],
    },
    find: {
      label: n.find,
      items: [
        { icon: "workers", label: n.findItems.workers.title, desc: n.findItems.workers.desc, href: l("workers") },
        { icon: "trips", label: n.findItems.trips.title, desc: n.findItems.trips.desc, href: l("trips") },
      ],
    },
    howItWorks: { label: n.howItWorks, href: l("howItWorks") },
    safety: { label: n.safety, href: l("safety") },
    fees: { label: n.fees, href: l("fees") },
    faq: { label: n.faq, href: l("faq") },
    about: { label: n.about, href: l("about") },
    contact: { label: n.contact, href: l("contact") },
    becomeWorker: { label: n.becomeWorker, href: l("becomeWorker") },
    becomeTraveller: { label: n.becomeTraveller, href: l("becomeTraveller") },
    earnLabel: n.mobileGroups.earn,
    login: { label: n.login, href: l("login") },
    register: { label: n.register, href: l("register") },
    cta: { label: n.cta, href: l("register") },
    menu: n.menu,
    closeMenu: n.closeMenu,
  }
}

/**
 * Mobile (<768): logo · [EN · Log in · ☰]
 * Tablet (768–1023): logo · [Services · Find · English · CTA · ☰]
 * Desktop (≥1024): logo · [Services · Find · How it works · Safety · English · Log in · CTA]
 * Wide (≥1280): + Earn with us. The bracketed part sits in a white pill (reference: Aquora).
 */
export function SiteHeader({ locale, t }: { locale: Locale; t: Dictionary }) {
  const nav = buildNav(locale, t)

  return (
    <HeaderShell>
      <a
        href="#main"
        className="sr-only rounded-lg bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        {t.common.skipToContent}
      </a>
      <div className="mx-auto flex h-16 w-full max-w-page items-center gap-2 px-4 sm:px-6 lg:h-20 lg:px-12">
        <Link href={href(locale, "home")} className="mr-1 shrink-0 rounded-lg md:mr-2" aria-label={t.common.brand}>
          <Logo />
        </Link>

        {/* white pill with the nav and the main action (reference: Aquora) */}
        <div className="ml-auto flex items-center gap-0.5 rounded-full border border-line bg-white p-1 text-ink shadow-sm shadow-black/5 md:gap-1 md:pl-2">
          <DesktopNav nav={nav} />
          <LanguageSwitch
            current={locale}
            label={t.common.switchLanguage}
            shortLabel={t.common.switchLanguageShort}
            className="rounded-full px-3 md:px-3.5"
          />
          <Button asChild variant="ghost" className="hidden rounded-full xl:inline-flex">
            <Link href={nav.becomeWorker.href}>{t.nav.earn}</Link>
          </Button>
          <Button asChild variant="ghost" className="rounded-full px-3 md:hidden lg:inline-flex lg:px-3.5">
            <Link href={nav.login.href}>{nav.login.label}</Link>
          </Button>
          <PillLink href={nav.cta.href} className="ml-1 hidden md:inline-flex">
            {nav.cta.label}
          </PillLink>
          <MobileMenu
            nav={nav}
            languageSwitch={<LanguageSwitch current={locale} label={t.common.switchLanguage} />}
          />
        </div>
      </div>
    </HeaderShell>
  )
}
