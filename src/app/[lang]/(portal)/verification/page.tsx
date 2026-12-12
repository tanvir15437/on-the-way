import type { Metadata } from "next"
import { ComingSoon } from "@/components/portal/coming-soon"
import { getDictionary } from "@/i18n/dictionaries"

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).portal.nav.items.verification }
}

export default function VerificationPage() {
  return <ComingSoon item="verification" />
}
