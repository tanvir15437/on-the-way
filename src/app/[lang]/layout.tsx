import type { Metadata, Viewport } from "next"
import { Instrument_Sans, Noto_Sans_Bengali, Phudu } from "next/font/google"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { locales } from "@/i18n/config"
import { getDictionary, getLocale } from "@/i18n/dictionaries"
import "../globals.css"

// Bangla: Noto Sans Bengali (built into Android, works everywhere).
// Latin: Instrument Sans for text below 32px, Phudu for display sizes (32px and up).
// The stacks in globals.css list the Latin font first; Bangla text falls through to Noto.
const bangla = Noto_Sans_Bengali({
  subsets: ["bengali"],
  variable: "--font-bangla",
  display: "swap",
})
const latin = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-latin",
  display: "swap",
})
const display = Phudu({
  subsets: ["latin"],
  variable: "--font-phudu",
  display: "swap",
})

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()
  const t = await getDictionary()
  return {
    title: { default: t.meta.title, template: `%s · ${t.common.brand}` },
    description: t.meta.description,
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
    openGraph: { locale: locale === "bn" ? "bn_BD" : "en_US" },
  }
}

export const viewport: Viewport = {
  themeColor: "#0f110f",
  width: "device-width",
  initialScale: 1,
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale()
  return (
    <html lang={locale} className={`${bangla.variable} ${latin.variable} ${display.variable}`}>
      <body className="min-h-dvh">
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster position="top-center" />
      </body>
    </html>
  )
}
