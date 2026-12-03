import Image from "next/image"
import Link from "next/link"
import { Check, Quote } from "lucide-react"
import { AvatarPhoto } from "@/components/shared/avatar-photo"
import { LanguageSwitch } from "@/components/shared/language-switch"
import { Logo } from "@/components/site/logo"
import { href } from "@/config/routes"
import { getDictionary, getLocale } from "@/i18n/dictionaries"

/**
 * Split screen for log in / sign up (references: Pointer, Neatenn).
 * Form on the left, photo + example quote on the right (desktop only).
 */
export default async function AuthLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale()
  const t = await getDictionary()
  const s = t.auth.side

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col px-4 py-4 sm:px-8 lg:px-12">
        <header className="flex items-center justify-between">
          <Link href={href(locale, "home")} aria-label={t.common.brand} className="rounded-lg">
            <Logo />
          </Link>
          <LanguageSwitch current={locale} label={t.common.switchLanguage} />
        </header>
        <main id="main" className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-md">{children}</div>
        </main>
        <footer className="text-12 text-muted-foreground">{t.footer.rights}</footer>
      </div>

      <aside className="relative hidden overflow-hidden p-3 lg:block">
        <div className="relative isolate flex h-full flex-col justify-end overflow-hidden rounded-xl p-10 text-deep-foreground">
          <Image src="/images/dummy/hero-travel.jpg" alt="" fill priority sizes="50vw" className="-z-20 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-deep via-deep/60 to-deep/10" />
          <ul className="grid gap-2">
            {s.points.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check aria-hidden className="size-4 text-deep-accent" /> {p}
              </li>
            ))}
          </ul>
          <figure className="mt-8 rounded-xl border border-deep-border bg-deep/60 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <Quote aria-hidden className="size-6 text-deep-accent" />
              <span className="rounded-sm border border-deep-border px-1.5 py-0.5 text-10 font-semibold tracking-wide text-deep-muted uppercase">
                {t.common.example}
              </span>
            </div>
            <blockquote className="mt-4 text-20 font-medium">“{s.quote}”</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <AvatarPhoto who="woman1" size={40} />
              <span>
                <span className="block font-semibold">{s.name}</span>
                <span className="block text-14 text-deep-muted">{s.role}</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </aside>
    </div>
  )
}
