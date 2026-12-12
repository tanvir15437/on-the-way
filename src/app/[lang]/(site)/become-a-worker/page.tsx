import type { Metadata } from "next"
import { EarnPage } from "@/components/site/earn-page"
import { getDictionary } from "@/i18n/dictionaries"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary()
  return { title: t.earnPages.worker.eyebrow, description: t.earnPages.worker.subtitle }
}

export default function BecomeWorkerPage() {
  return <EarnPage kind="worker" />
}
