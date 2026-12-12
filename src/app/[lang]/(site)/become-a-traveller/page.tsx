import type { Metadata } from "next"
import { EarnPage } from "@/components/site/earn-page"
import { getDictionary } from "@/i18n/dictionaries"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary()
  return { title: t.earnPages.traveller.eyebrow, description: t.earnPages.traveller.subtitle }
}

export default function BecomeTravellerPage() {
  return <EarnPage kind="traveller" />
}
