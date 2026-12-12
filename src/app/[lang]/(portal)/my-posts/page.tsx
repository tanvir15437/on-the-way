import type { Metadata } from "next"
import { ComingSoon } from "@/components/portal/coming-soon"
import { getDictionary } from "@/i18n/dictionaries"

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).portal.nav.items.myPosts }
}

export default function MyPostsPage() {
  return <ComingSoon item="myPosts" />
}
