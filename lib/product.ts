export type Product = {
  id: number
  title: string
  author: string
  price: number
  originalPrice?: number
  discount?: number
  image?: string
  dateAdded: string
  views: number
  salesCount: number
  stock: number
  restocked: boolean
  category?: string
  tags?: string[]
  country?: string
}

const daysAgo = (n: number) => new Date(Date.now() - n * 24 * 60 * 60 * 1000).toISOString()
const MS_PER_DAY = 1000 * 60 * 60 * 24
// Snap 'now' to UTC midnight once per module load to avoid SSR/CSR drifts
const SNAP_NOW_UTC = (() => {
  const now = new Date()
  return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
})()
const daysOld = (iso: string) => Math.floor((SNAP_NOW_UTC - new Date(iso).getTime()) / MS_PER_DAY)

// Compute discount percentage from price and originalPrice (both may be undefined)
const computeDiscount = (price?: number, originalPrice?: number) => {
  if (
    typeof price !== 'number' || isNaN(price) || price <= 0 ||
    typeof originalPrice !== 'number' || isNaN(originalPrice) || originalPrice <= 0
  ) {
    return 0
  }
  const pct = Math.round((1 - price / originalPrice) * 100)
  return Math.max(0, pct)
}

const baseProducts: Omit<Product, "views" | "salesCount" | "stock" | "restocked" | "country">[] = [
  {
    id: 1,
    title: "Katabasis",
    author: "R.F. Kuang",
    price: 433,
    originalPrice: 699,
    image: "https://ik.imagekit.io/kherwalbazaar/KHERWAL%20BAZAAR/SHAYARI%20BOOK%20COVER%20FRONT.jpg?updatedAt=1761991111730",
    dateAdded: daysAgo(1),
    category: "Fiction",
  },
  {
    id: 2,
    title: "GCSE Combined Science AQA",
    author: "CGP Books",
    price: 1386,
    originalPrice: 1507,
    image: "https://ik.imagekit.io/kherwalbazaar/KHERWAL%20BAZAAR/SHAYARI%20BOOK%20COVER%20FRONT.jpg?updatedAt=1761991111730",
    dateAdded: daysAgo(2),
    category: "Education",
  },
  {
    id: 3,
    title: "GCSE Combined Science AQA",
    author: "CGP Books",
    price: 2240,
    originalPrice: 2409,
    image: "https://ik.imagekit.io/kherwalbazaar/KHERWAL%20BAZAAR/SHAYARI%20BOOK%20COVER%20FRONT.jpg?updatedAt=1761991111730",
    dateAdded: daysAgo(4),
    category: "Education",
  },
  {
    id: 4,
    title: "Speech Acts",
    author: "Geeta Kapur",
    price: 736,
    originalPrice: 995,
    image: "https://ik.imagekit.io/kherwalbazaar/KHERWAL%20BAZAAR/SHAYARI%20BOOK%20COVER%20FRONT.jpg?updatedAt=1761991111730",
    dateAdded: daysAgo(8),
    category: "Art",
  },
  {
    id: 5,
    title: "End Game",
    author: "Jeffrey Archer",
    price: 319,
    originalPrice: 499,
    image: "https://ik.imagekit.io/kherwalbazaar/KHERWAL%20BAZAAR/SHAYARI%20BOOK%20COVER%20FRONT.jpg?updatedAt=1761991111730",
    dateAdded: daysAgo(6),
    category: "Thriller",
  },
  {
    id: 6,
    title: "Breath",
    author: "Prem Rawat",
    price: 206,
    originalPrice: 299,
    image: "https://ik.imagekit.io/kherwalbazaar/KHERWAL%20BAZAAR/SHAYARI%20BOOK%20COVER%20FRONT.jpg?updatedAt=1761991111730",
    dateAdded: daysAgo(0),
    category: "Spiritual",
  },
  {
    id: 7,
    title: "One Golden Summer",
    author: "Carley Fortune",
    price: 455,
    originalPrice: 599,
    image: "https://ik.imagekit.io/kherwalbazaar/KHERWAL%20BAZAAR/SHAYARI%20BOOK%20COVER%20FRONT.jpg?updatedAt=1761991111730",
    dateAdded: daysAgo(10),
    category: "Romance",
  },
  {
    id: 8,
    title: "Visual Guide Our Universe",
    author: "Susanne Stem",
    price: 363,
    originalPrice: 595,
    image: "https://ik.imagekit.io/kherwalbazaar/KHERWAL%20BAZAAR/SHAYARI%20BOOK%20COVER%20FRONT.jpg?updatedAt=1761991111730",
    dateAdded: daysAgo(3),
    category: "Science",
  },
  {
    id: 9,
    title: "Shayari Book Cover",
    author: "Balakram Tudu",
    price: 20,
    originalPrice: 20,
    image: "https://ik.imagekit.io/kherwalbazaar/KHERWAL%20BAZAAR/SHAYARI%20BOOK%20COVER%20FRONT.jpg?updatedAt=1761991111730",
    dateAdded: daysAgo(5),
    category: "Poetry",
  },
  {
    id: 10,
    title: "The Shining",
    author: "Stephen King",
    price: 383,
    originalPrice: 599,
    image: "https://ik.imagekit.io/kherwalbazaar/KHERWAL%20BAZAAR/SHAYARI%20BOOK%20COVER%20FRONT.jpg?updatedAt=1761991111730",
    dateAdded: daysAgo(9),
    category: "Horror",
    tags: ["horror", "spooky"],
  },
  {
    id: 11,
    title: "Ghosts of the Silent Hills",
    author: "Anita Krishan",
    price: 207,
    originalPrice: 249,
    image: "https://ik.imagekit.io/kherwalbazaar/KHERWAL%20BAZAAR/SHAYARI%20BOOK%20COVER%20FRONT.jpg?updatedAt=1761991111730",
    dateAdded: daysAgo(7),
    category: "Horror",
    tags: ["ghost", "halloween"],
  },
  {
    id: 12,
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    price: 0,
    originalPrice: 0,
    image: "https://ik.imagekit.io/kherwalbazaar/KHERWAL%20BAZAAR/SHAYARI%20BOOK%20COVER%20FRONT.jpg?updatedAt=1761991111730" ,
    dateAdded: daysAgo(11),
    category: "Classic",
    tags: ["international"],
  },
]


const seedMetrics = (id: number) => {
  const views = 500 + ((id * 137) % 4500) // 500 - 4999
  const salesCount = 20 + ((id * 53) % 1400) // 20 - 1419 for intl threshold variety
  return { views, salesCount }
}

const seedInventory = (id: number) => {
  const stock = 30 + ((id * 83) % 470) // 30 - 499
  const restocked = (id % 5) === 0
  return { stock, restocked }
}

const seedCountry = (id: number): string => {
  const countries = ["USA", "UK", "Canada", "Australia", "Germany", "France", "Japan", "India"]
  return countries[id % countries.length]
}

const addTagsFromTitle = (title?: string, existing?: string[]): string[] | undefined => {
  if (!title) return existing
  const lowers = title.toLowerCase()
  const addable = ["halloween", "horror", "thriller", "mystery", "ghost", "spooky", "international", "global", "worldwide"]
  const extra = addable.filter((k) => lowers.includes(k))
  const merged = [...(existing ?? []), ...extra]
  return merged.length ? Array.from(new Set(merged)) : undefined
}

export const products: Product[] = baseProducts.map((p) => {
  const metrics = seedMetrics(p.id)
  const inventory = seedInventory(p.id)
  const country = seedCountry(p.id)
  const tags = addTagsFromTitle(p.title, p.tags)
  const discount = computeDiscount(p.price, p.originalPrice)
  return { ...p, discount, ...metrics, ...inventory, country, tags }
})

// --------------------
// 🆕 NEW ARRIVALS
// --------------------
export const newArrivals = products
  .filter((p) => daysOld(p.dateAdded) <= 7)
  .sort((a, b) => {
    const diff = new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
    return diff !== 0 ? diff : b.id - a.id
  })

// --------------------
// 🔥 TRENDING PRODUCTS
// --------------------
export const trendingProducts = products
  .map((p) => {
    const d = daysOld(p.dateAdded)
    const score = (p.views * 0.7) + (p.salesCount * 0.3) - d
    return { ...p, score }
  })
  .sort((a, b) => (b.score - a.score) || (b.id - a.id))
  .slice(0, 8)

// --------------------
// 🏆 BEST SELLERS
// --------------------
export const bestSellers = products
  .map((p) => {
    const d = daysOld(p.dateAdded)
    const sellerScore = (p.salesCount / (d + 1)) * (p.restocked ? 1.2 : 1)
    return { ...p, sellerScore, daysOld: d }
  })
  .filter((p) => p.daysOld <= 30)
  .sort((a, b) => (b.sellerScore - a.sellerScore) || (b.id - a.id))
  .slice(0, 8)

// --------------------
// 🎃 HALLOWEEN BOOKS
// --------------------
export const halloweenBooks = products
  .filter((p) => {
    const month = new Date().getMonth() + 1
    const isHalloweenSeason = month === 10 || month === 11
    const spookyTags = ["halloween", "horror", "thriller", "ghost", "spooky"]
    return isHalloweenSeason && spookyTags.some((tag) =>
      p.title.toLowerCase().includes(tag) ||
      (p.category && p.category.toLowerCase().includes(tag)) ||
      (p.tags && p.tags.some((t) => spookyTags.includes(String(t).toLowerCase())))
    )
  })
  .sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime())
  .slice(0, 8)

// --------------------
// 🌍 INTERNATIONAL BESTSELLERS
// --------------------
export const internationalBestsellers = products
  .filter((p) =>
    (p.salesCount > 500 || (p.tags && p.tags.map((t) => String(t).toLowerCase()).includes("international"))) &&
    p.country && p.country.toLowerCase() !== "india"
  )
  .map((p) => ({
    ...p,
    globalScore: (p.salesCount * 0.8) + ((p.views || 0) * 0.2),
  }))
  .sort((a, b) => b.globalScore - a.globalScore)
  .slice(0, 10)

// named exports above are sufficient
