import Link from "next/link"
import { FileWarning } from "lucide-react"
import { PageContainer } from "@/components/site/kit"
import { href } from "@/config/routes"
import type { Locale } from "@/i18n/config"
import type { Dictionary } from "@/i18n/dictionaries"
import { formatNumber } from "@/lib/money"

type Doc = Dictionary["legal"]["terms"]

/**
 * Body of a legal page (terms, privacy): draft notice and date, numbered contents that stick on desktop,
 * then numbered sections with an anchor each (#s1, #s2 …). The hero comes from the page.
 */
export function LegalDoc({ doc, legal, locale }: { doc: Doc; legal: Dictionary["legal"]; locale: Locale }) {
  return (
    <section aria-label={doc.title} className="py-12 lg:py-16">
      <PageContainer>
        <div className="flex flex-col gap-3 rounded-tile bg-paper p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <p className="flex gap-3 text-16 font-medium text-ink">
            <FileWarning aria-hidden className="mt-0.5 size-5 shrink-0 text-warning" />
            {legal.draft}
          </p>
          <p className="shrink-0 text-14 text-body sm:pl-6">{legal.updated}</p>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
          <nav aria-labelledby="contents-title" className="lg:sticky lg:top-28 lg:self-start">
            <p id="contents-title" className="text-16 font-medium text-body">
              <span aria-hidden>/</span>
              {legal.contents}
            </p>
            <ol className="mt-4 grid gap-1">
              {doc.sections.map((s, i) => (
                <li key={s.title}>
                  <Link
                    href={`#s${i + 1}`}
                    className="flex min-h-tap items-center gap-3 rounded-full px-3 text-16 text-ink transition-colors hover:bg-paper"
                  >
                    <span className="w-5 shrink-0 text-14 text-body tabular-nums">{formatNumber(i + 1, locale)}</span>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <div className="max-w-3xl">
            {doc.sections.map((s, i) => (
              <section
                key={s.title}
                id={`s${i + 1}`}
                aria-labelledby={`s${i + 1}-title`}
                className="scroll-mt-28 border-t border-line py-8 first:border-t-0 first:pt-0"
              >
                <h2 id={`s${i + 1}-title`} className="flex gap-4 font-display text-32 leading-[1.15] font-semibold text-ink">
                  <span className="text-body tabular-nums">{formatNumber(i + 1, locale)}.</span>
                  {s.title}
                </h2>
                <div className="mt-4 grid gap-3 text-18 text-body">
                  {s.body.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </section>
            ))}
            <p className="mt-4 border-t border-line pt-8 text-16 text-body">
              <Link href={href(locale, "contact")} className="font-semibold text-ink underline underline-offset-4">
                {legal.questions}
              </Link>
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  )
}
