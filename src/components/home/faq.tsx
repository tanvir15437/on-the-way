import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { HomeHeading, PageContainer, PillLink } from "@/components/site/kit"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"

/** Centered heading, one bordered box of questions with grey chevrons (reference: Aquora FAQ). */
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
    <section aria-labelledby="faq-title" className="py-12 lg:py-16">
      <PageContainer>
        <HomeHeading id="faq-title" kicker={t.eyebrow} title={t.title} />

        <Accordion
          type="single"
          collapsible
          defaultValue="q0"
          className="mx-auto mt-12 max-w-4xl lg:mt-16"
        >
          {t.items.map((item, i) => (
            <AccordionItem key={item.q} value={`q${i}`} className="border-line px-3 sm:px-5">
              <AccordionTrigger className="min-h-tap items-center gap-4 py-6 text-18 font-semibold text-ink hover:no-underline lg:text-20 **:data-[slot=accordion-trigger-icon]:size-8 **:data-[slot=accordion-trigger-icon]:rounded-full **:data-[slot=accordion-trigger-icon]:bg-paper **:data-[slot=accordion-trigger-icon]:p-2 **:data-[slot=accordion-trigger-icon]:text-ink">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-16 text-body lg:text-18">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-10 flex justify-center">
          <PillLink href={href(locale, "faq")}>{t.cta}</PillLink>
        </div>
      </PageContainer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </section>
  )
}
