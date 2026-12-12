import type { Metadata } from "next"
import { CategoryPage } from "@/components/site/category-page"
import { getDictionary } from "@/i18n/dictionaries"

// Fixed route (not [slug]) so the page needs no URL data; see config/categories.ts.
export async function generateMetadata(): Promise<Metadata> {
  const p = (await getDictionary()).categoryPages.items["flat-visit"]
  return { title: p.name, description: p.subtitle }
}

export default function FlatVisitCategoryPage() {
  return <CategoryPage slug="flat-visit" />
}
