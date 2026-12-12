import type { Metadata } from "next"
import { GhostPillLink, PillLink } from "@/components/site/kit"
import { LegalDoc } from "@/components/site/legal-doc"
import { PageHero } from "@/components/site/page-hero"
import { href } from "@/config/routes"
import { getDictionary, getLocale } from "@/i18n/dictionaries"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary()
  return { title: t.legal.privacy.title, description: t.legal.privacy.subtitle }
}

/** Privacy policy. DRAFT copy (see legal.draft) until it has been reviewed by a lawyer. */
export default async function PrivacyPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const doc = t.legal.privacy

  return (
    <div className="bg-white">
      <PageHero id="privacy-title" kicker={t.footer.privacy} title={doc.title} subtitle={doc.subtitle} photo="/images/dummy/send-documents.jpg">
        <PillLink href={href(locale, "contact")} tone="light">
          {t.nav.contact}
        </PillLink>
        <GhostPillLink href={href(locale, "terms")} tone="dark">
          {t.legal.terms.title}
        </GhostPillLink>
      </PageHero>
      <LegalDoc doc={doc} legal={t.legal} locale={locale} />
    </div>
  )
}
