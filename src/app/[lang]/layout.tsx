import type { Metadata, Viewport } from "next"
import { Instrument_Sans, Noto_Sans_Bengali } from "next/font/google"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { locales } from "@/i18n/config"
import { getDictionary, getLocale } from "@/i18n/dictionaries"
import "../globals.css"

// Bangla: Noto Sans Bengali (built into Android, works everywhere). Latin: Instrument Sans.
// The stack in globals.css lists Instrument Sans first; Bangla text falls through to Noto.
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
  themeColor: "#0f766e",
  width: "device-width",
  initialScale: 1,
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale()
  return (
    <html lang={locale} className={`${bangla.variable} ${latin.variable}`}>
      <body className="min-h-dvh">
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster position="top-center" />
      </body>
    </html>
  )
}
