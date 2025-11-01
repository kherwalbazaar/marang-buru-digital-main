import Link from "next/link"
import { products, newArrivals, bestSellers, trendingProducts, halloweenBooks, internationalBestsellers } from "../../../lib/product"
import SectionListClient from "./SectionListClient"

const titleMap: Record<string, string> = {
  "new-arrivals": "New Arrivals",
  "bestsellers": "Best Sellers",
  "trending": "Trending Products",
  "halloween-books": "Halloween Books",
  "international-bestsellers": "International Bestsellers",
  // Generic sections from homepage
  "box-sets": "Box Sets",
  "fiction-books": "Fiction Books",
  "award-winners": "Award Winners",
  "featured-authors": "Featured Authors",
  "todays-deal": "Today's Deal",
  "request-a-book": "Request a Book",
}

function getData(slug: string) {
  switch (slug) {
    case "new-arrivals":
      return newArrivals
    case "bestsellers":
      return bestSellers
    case "trending":
      return trendingProducts
    case "halloween-books":
      return halloweenBooks
    case "international-bestsellers":
      return internationalBestsellers
    case "box-sets":
    case "fiction-books":
    case "award-winners":
    case "featured-authors":
    case "todays-deal":
    case "request-a-book":
      return products
    default: {
      // Fallback: filter by category name if exists; otherwise show all
      const byCategory = products.filter((p) => (p.category || "").toLowerCase().replace(/\s+/g, "-") === slug)
      return byCategory.length ? byCategory : products
    }
  }
}

export default async function SectionPage({ params }: { params: { slug: string } } | { params: Promise<{ slug: string }> }) {
  const resolved = (params instanceof Promise) ? await params : params
  const slug = resolved?.slug || ""
  const items = getData(slug)
  const safeTitle = slug ? slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) : "All Products"
  const title = titleMap[slug] || safeTitle

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-200 sticky top-0 bg-white z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-serif font-bold">{title}</h1>
          <Link href="/" className="text-red-600 hover:underline">Back to Home</Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <SectionListClient items={items} />
      </main>
    </div>
  )
}
