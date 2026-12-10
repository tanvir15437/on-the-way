import Image from "next/image"
import { BadgeCheck } from "lucide-react"
import { GhostPillLink, PageContainer, PillLink } from "@/components/site/kit"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"

/** Dark rounded panel, text left and photo right (reference: Aquora CTA). Dummy city photo. */
export function FinalCta({ t, locale }: { t: Dictionary["home"]["finalCta"]; locale: Locale }) {
  return (
    <section aria-labelledby="final-cta-title" className="pb-12 lg:pb-16">
      <div className="rounded-panel bg-ink py-16 text-white lg:py-24">
        <PageContainer className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <h2 id="final-cta-title" className="type-section text-balance">
              {t.title}
            </h2>
            <p className="mt-5 flex items-center gap-2 text-18 text-ink-muted">
              <BadgeCheck aria-hidden className="size-5 shrink-0 text-white" /> {t.subtitle}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <PillLink href={href(locale, "register")} tone="light">
                {t.primary}
              </PillLink>
              <GhostPillLink href={href(locale, "login")} tone="dark">
                {t.secondary}
              </GhostPillLink>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-card lg:aspect-[5/4]">
            <Image src="/images/dummy/city.jpg" alt="" fill sizes="(min-width: 1024px) 45vw, 95vw" className="object-cover" />
          </div>
        </PageContainer>
      </div>
    </section>
  )
}
