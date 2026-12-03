import Image from "next/image"
import { BadgeCheck } from "lucide-react"
import { ButtonLink } from "@/components/site/button-link"
import { Container } from "@/components/site/container"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"

/** Closing photo card (references: Rubeus, Neatenn). Dummy city photo under a deep overlay. */
export function FinalCta({ t, locale }: { t: Dictionary["home"]["finalCta"]; locale: Locale }) {
  return (
    <section aria-labelledby="final-cta-title" className="py-16 md:py-24">
      <Container>
        <div className="relative isolate overflow-hidden rounded-xl border px-6 py-16 text-center text-deep-foreground sm:px-10 md:py-24">
          <Image src="/images/dummy/city.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-deep/80" />
          <div className="mx-auto max-w-2xl">
            <h2 id="final-cta-title" className="type-h1 text-balance">
              {t.title}
            </h2>
            <p className="mt-4 flex items-center justify-center gap-2 type-body-lg text-deep-muted">
              <BadgeCheck aria-hidden className="size-5 text-deep-accent" /> {t.subtitle}
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href={href(locale, "register")} variant="highlight">
                {t.primary}
              </ButtonLink>
              <ButtonLink href={href(locale, "login")} variant="outline-dark" arrow={false}>
                {t.secondary}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
