import type { Metadata } from "next"
import { ServicePage } from "@/components/site/service-page"
import { getDictionary } from "@/i18n/dictionaries"

// Fixed route (not [service]) so the page reads no URL data and navigations stay instant.
export async function generateMetadata(): Promise<Metadata> {
  const s = (await getDictionary()).servicePages.flat
  return { title: s.eyebrow, description: s.subtitle }
}

export default function FlatVisitServicePage() {
  return <ServicePage service="flat" />
}
