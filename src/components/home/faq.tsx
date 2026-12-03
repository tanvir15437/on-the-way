import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ButtonLink } from "@/components/site/button-link"
import { Container, Eyebrow, Section } from "@/components/site/container"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"

/** Heading on the left, bordered questions on the right (references: Movexa, Pointer). */
export function Faq({ t, locale }: { t: Dictionary["home"]["faq"]; locale: Locale }) {
  // FAQPage structured data helps the questions show in search results.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  }

  return (
    <Section aria-labelledby="faq-title" className="bg-surface">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 id="faq-title" className="mt-4 type-h2 text-balance">
            {t.title}
          </h2>
          <ButtonLink href={href(locale, "faq")} variant="outline" className="mt-8">
            {t.cta}
          </ButtonLink>
        </div>

        <Accordion type="single" collapsible defaultValue="q0" className="grid gap-3">
          {t.items.map((item, i) => (
            <AccordionItem
              key={item.q}
              value={`q${i}`}
              className="rounded-xl border bg-card px-5 last:border-b data-[state=open]:border-primary/30"
            >
              <AccordionTrigger className="min-h-tap py-5 text-18 font-semibold hover:no-underline">{item.q}</AccordionTrigger>
              <AccordionContent className="pb-5 text-16 text-muted-foreground">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </Section>
  )
}
