import { ShieldCheck } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { HomeHeading, PageContainer } from "@/components/site/kit"
import type { Locale } from "@/i18n/config"
import { formatNumber, formatTaka, type Poisha } from "@/lib/money"
import { cn } from "@/lib/utils"

/**
 * Building blocks shared by the inner pages (fees, FAQ, earn, categories, post a task).
 * Same look as the home sections: Phudu titles, paper cards, mild strokes.
 */

export type QA = { q: string; a: string }

/** The home FAQ look (one bordered list, grey round chevrons), without the "see all" link. */
export function QuestionList({ items, idPrefix = "q", className }: { items: QA[]; idPrefix?: string; className?: string }) {
  return (
    <Accordion type="single" collapsible defaultValue={`${idPrefix}0`} className={cn("mx-auto max-w-4xl", className)}>
      {items.map((item, i) => (
        <AccordionItem key={item.q} value={`${idPrefix}${i}`} className="border-line px-3 sm:px-5">
          <AccordionTrigger className="min-h-tap items-center gap-4 py-6 text-18 font-semibold text-ink hover:no-underline lg:text-20 **:data-[slot=accordion-trigger-icon]:size-8 **:data-[slot=accordion-trigger-icon]:rounded-full **:data-[slot=accordion-trigger-icon]:bg-paper **:data-[slot=accordion-trigger-icon]:p-2 **:data-[slot=accordion-trigger-icon]:text-ink">
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="pb-6 text-16 text-body lg:text-18">{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

/** Section with a centered heading and a QuestionList. */
export function FaqSection({ id, kicker, title, items }: { id: string; kicker?: string; title: string; items: QA[] }) {
  return (
    <section aria-labelledby={id} className="py-12 lg:py-16">
      <PageContainer>
        <HomeHeading id={id} kicker={kicker} title={title} />
        <QuestionList items={items} idPrefix={`${id}-`} className="mt-12 lg:mt-16" />
      </PageContainer>
    </section>
  )
}

/** Numbered cards in a row (same as the Safety page report steps). */
export function NumberedSteps({ steps, locale, className }: { steps: { title: string; desc: string }[]; locale: Locale; className?: string }) {
  return (
    <ol className={cn("grid gap-4 sm:grid-cols-2 lg:gap-5", steps.length === 3 ? "md:grid-cols-3" : "lg:grid-cols-4", className)}>
      {steps.map((step, i) => (
        <li key={step.title} className="rounded-tile bg-paper p-6">
          <span className="grid size-10 place-items-center rounded-full bg-ink text-14 font-semibold text-white tabular-nums">
            {formatNumber(i + 1, locale)}
          </span>
          <h3 className="mt-5 text-20 font-semibold tracking-heading text-ink">{step.title}</h3>
          <p className="mt-2 text-16 text-body">{step.desc}</p>
        </li>
      ))}
    </ol>
  )
}

export type BreakdownLine = { label: string; poisha: Poisha; sign?: "+" | "−" }

/**
 * Money card in the home look: every line visible, total last, optional safety note.
 * Amounts are previews (see lib/money); real ones come from the API.
 */
export function BreakdownCard({
  title,
  lines,
  total,
  note,
  locale,
  tone = "light",
  className,
}: {
  title?: string
  lines: BreakdownLine[]
  total: BreakdownLine
  note?: string
  locale: Locale
  tone?: "light" | "dark"
  className?: string
}) {
  const dark = tone === "dark"
  return (
    <div className={cn("rounded-tile p-6 sm:p-8", dark ? "bg-ink text-white" : "bg-paper text-ink", className)}>
      {title && <p className="text-20 font-semibold tracking-heading">{title}</p>}
      <dl className={cn("grid gap-3", title && "mt-6")}>
        {lines.map((line) => (
          <div key={line.label} className="flex items-baseline justify-between gap-4 text-16">
            <dt className={dark ? "text-ink-muted" : "text-body"}>{line.label}</dt>
            <dd className="font-medium tabular-nums">
              {line.sign && <span aria-hidden>{line.sign} </span>}
              {formatTaka(line.poisha, locale)}
            </dd>
          </div>
        ))}
      </dl>
      <div className={cn("mt-5 flex items-baseline justify-between gap-4 border-t pt-5", dark ? "border-ink-line" : "border-black/10")}>
        <span className="text-18 font-semibold">{total.label}</span>
        <span className="font-display text-32 leading-none font-semibold whitespace-nowrap tabular-nums">{formatTaka(total.poisha, locale)}</span>
      </div>
      {note && (
        <p className={cn("mt-5 flex gap-2 rounded-card p-3 text-14", dark ? "bg-ink-soft text-ink-muted" : "bg-white text-body")}>
          <ShieldCheck aria-hidden className="mt-0.5 size-4 shrink-0" />
          <span>{note}</span>
        </p>
      )}
    </div>
  )
}
