import Image from "next/image"
import Link from "next/link"
import { Quote } from "lucide-react"
import { AvatarPhoto } from "@/components/shared/avatar-photo"
import { LanguageSwitch } from "@/components/shared/language-switch"
import { CheckCircle } from "@/components/site/kit"
import { Logo } from "@/components/site/logo"
import { href } from "@/config/routes"
import { getDictionary, getLocale } from "@/i18n/dictionaries"

/**
 * Split screen for log in / sign up, in the home look.
 * Form on the left; on desktop, the inner-page hero's photo panel on the right (rounded, dark ink fade)
 * with the trust points and an example quote.
 */
export default async function AuthLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale()
  const t = await getDictionary()
  const s = t.auth.side

  return (
    <div className="grid min-h-dvh bg-white lg:grid-cols-2">
      <div className="flex flex-col px-4 py-4 sm:px-8 lg:px-12">
        <header className="flex items-center justify-between">
          <Link href={href(locale, "home")} aria-label={t.common.brand} className="rounded-lg">
            <Logo />
          </Link>
          <LanguageSwitch current={locale} label={t.common.switchLanguage} className="rounded-full px-3.5 text-16 font-medium" />
        </header>
        <main id="main" className="flex flex-1 items-center justify-center py-10 lg:py-16">
          <div className="w-full max-w-md">{children}</div>
        </main>
        <footer className="text-14 text-body">{t.footer.rights}</footer>
      </div>

      <aside className="relative hidden p-2 lg:block lg:py-6 lg:pr-6">
        <div className="sticky top-6 isolate flex h-[calc(100dvh-3rem)] flex-col justify-end overflow-hidden rounded-panel bg-ink p-10 text-white">
          <Image src="/images/dummy/hero-travel.jpg" alt="" fill priority sizes="50vw" className="-z-20 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/55 to-ink/10" />
          <ul className="grid gap-3">
            {s.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-16 font-medium">
                <CheckCircle tone="dark" /> {p}
              </li>
            ))}
          </ul>
          <figure className="mt-8 rounded-tile bg-ink/60 p-6 ring-1 ring-white/10 backdrop-blur">
            <div className="flex items-center justify-between">
              <Quote aria-hidden className="size-6 text-white/70" />
              <span className="rounded-full bg-white/10 px-2.5 py-1 text-12 font-medium text-ink-muted">{t.common.example}</span>
            </div>
            <blockquote className="mt-4 text-20 font-medium">“{s.quote}”</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <AvatarPhoto who="woman1" size={40} />
              <span>
                <span className="block font-semibold">{s.name}</span>
                <span className="block text-14 text-ink-muted">{s.role}</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </aside>
    </div>
  )
}
