import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { getDictionary, getLocale } from "@/i18n/dictionaries"

// Shared shell for every public page: header, main, footer.
export default async function SiteLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale()
  const t = await getDictionary()

  return (
    <>
      <SiteHeader locale={locale} t={t} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter locale={locale} t={t} />
    </>
  )
}
