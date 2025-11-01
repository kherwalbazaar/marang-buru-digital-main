"use client"

import { useState } from "react"
import { Search, Heart, ShoppingCart, User, Menu } from "lucide-react"
import Image from "next/image"
import { newArrivals } from "../lib/new-arrivals"
import { halloweenBooks } from "../lib/halloween-books"
import { bestSellers } from "../lib/best-sellers"
import { trendingBooks } from "../lib/trending-books"
import { internationalBestsellers } from "../lib/international-bestsellers"

const DEFAULT_IMAGE = "https://ik.imagekit.io/kherwalbazaar/Guru%20baba?updatedAt=1761987352122"

const NewArrivalsSection = () => {
  const books = newArrivals

  return (
    <div id="new-arrivals" className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-serif">New Arrivals</h2>
          <a href="#" className="text-red-600 font-semibold hover:underline">
            See All
          </a>
        </div>
        <div className="grid grid-cols-4 gap-6">
          {[...books]
            .sort((a, b) => b.id - a.id)
            .map((book) => (
            <div key={book.id} className="group">
              <div className="relative mb-4 bg-gray-100 rounded-lg overflow-hidden aspect-[3/4]">
                <Image
                  src={book.image || DEFAULT_IMAGE}
                  alt={book.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute top-3 right-3 bg-red-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-sm">
                  {book.discount}%
                </div>
              </div>
              <h3 className="font-serif text-sm font-semibold mb-1">{book.title}</h3>
              <p className="text-gray-600 text-xs mb-3">{book.author}</p>
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-xs text-gray-500 mb-2">No Review Yet</p>
              <div className="flex gap-2">
                <span className="text-red-600 font-bold">₹{book.price}</span>
                <span className="line-through text-gray-500 text-sm">₹{book.originalPrice}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const SimpleGridSection = ({ id, title }) => {
  const items = Array.from({ length: 8 }, (_, i) => ({ title: `${title} Item ${i + 1}` }))
  return (
    <div id={id} className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-serif">{title}</h2>
          <a href="#" className="text-red-600 font-semibold hover:underline">
            See All
          </a>
        </div>
        <div className="grid grid-cols-4 gap-6">
          {items.map((it, idx) => (
            <div key={idx} className="group bg-white rounded-lg p-4">
              <div className="relative mb-4 bg-gray-100 rounded-lg overflow-hidden aspect-[3/4]">
                <Image
                  src={DEFAULT_IMAGE}
                  alt={it.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <h3 className="font-serif text-sm font-semibold mb-1 line-clamp-2">{it.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const CategorySection = ({ title, bgGradient, books }) => {
  return (
    <div className={`${bgGradient} py-8 px-6 rounded-lg`}>
      <h3 className="text-xl font-serif font-bold mb-2 text-gray-800 uppercase">{title}</h3>
      <p className="text-sm text-gray-700 mb-4 font-semibold uppercase">
        {title === "FOR READERS WHO WANT MORE THAN JUST A PLOT" && "Adult Fiction"}
        {title === "HEART LEADS AND THE STORY FOLLOWS..." && "Romance"}
        {title === "MURDER, MAYHEM & MYSTERY SHELF" && "Crime and Thriller"}
      </p>
      <div className="flex gap-3 overflow-x-auto pb-4">
        {books.map((book, idx) => (
          <div key={idx} className="flex-shrink-0 w-24 h-32 bg-gray-300 rounded-lg overflow-hidden">
            <Image
              src={book || DEFAULT_IMAGE}
              alt="book"
              width={96}
              height={128}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

const PromobannerSection = ({ title, image1, image2, bgColor }) => {
  return (
    <div className={`${bgColor} py-12 px-8 rounded-lg text-white`}>
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <p className="text-5xl font-bold mb-8">Up to 70% off</p>
      <div className="flex gap-4">
        {[image1, image2].map((img, idx) => (
          <div key={idx} className="w-24 h-32 bg-gray-600 rounded-lg overflow-hidden">
            <Image
              src={img || DEFAULT_IMAGE}
              alt="promo"
              width={96}
              height={128}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

const BestSellersSection = () => {
  const books = bestSellers

  return (
    <div id="bestsellers" className="py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-serif">Best Sellers</h2>
          <a href="#" className="text-red-600 font-semibold hover:underline">
            See All
          </a>
        </div>
        <div className="grid grid-cols-4 gap-6">
          {books.map((book, idx) => (
            <div key={idx} className="group bg-white rounded-lg p-4">
              <div className="relative mb-4 bg-gray-100 rounded-lg overflow-hidden aspect-[3/4]">
                <Image
                  src={book.image || DEFAULT_IMAGE}
                  alt={book.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute top-3 right-3 bg-red-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-sm">
                  {book.discount}%
                </div>
              </div>
              <h3 className="font-serif text-sm font-semibold mb-1 line-clamp-2">{book.title}</h3>
              <p className="text-gray-600 text-xs mb-3">{book.author}</p>
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ★
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <span className="text-red-600 font-bold">₹{book.price}</span>
                <span className="line-through text-gray-500 text-sm">₹{book.originalPrice}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const HalloweenBooksSection = () => {
  const books = halloweenBooks

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-serif">Halloween Books</h2>
          <a href="#" className="text-red-600 font-semibold hover:underline">
            See All
          </a>
        </div>
        <div className="grid grid-cols-4 gap-6">
          {books.map((book, idx) => (
            <div key={idx} className="group">
              <div className="relative mb-4 bg-gray-100 rounded-lg overflow-hidden aspect-[3/4]">
                <Image
                  src={book.image || DEFAULT_IMAGE}
                  alt={book.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
                {book.discount > 0 && (
                  <div className="absolute top-3 right-3 bg-red-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-sm">
                    {book.discount}%
                  </div>
                )}
              </div>
              <h3 className="font-serif text-sm font-semibold mb-1">{book.title}</h3>
              <p className="text-gray-600 text-xs mb-3">{book.author}</p>
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ★
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <span className="text-red-600 font-bold">₹{book.price}</span>
                {book.originalPrice > 0 && (
                  <span className="line-through text-gray-500 text-sm">₹{book.originalPrice}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const TrendingSection = () => {
  const books = trendingBooks

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-serif">Now Trending</h2>
          <a href="#" className="text-red-600 font-semibold hover:underline">
            See All
          </a>
        </div>
        <div className="grid grid-cols-4 gap-6">
          {books.map((book, idx) => (
              <div key={idx} className="group">
                <div className="relative mb-4 bg-gray-100 rounded-lg overflow-hidden aspect-[3/4]">
                  <Image
                    src={book.image || DEFAULT_IMAGE}
                    alt={book.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute top-3 right-3 bg-red-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-sm">
                    {book.discount}%
                  </div>
                </div>
                <h3 className="font-serif text-sm font-semibold mb-1 line-clamp-2">{book.title}</h3>
                <p className="text-gray-600 text-xs mb-3">{book.author}</p>
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">
                      ★
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <span className="text-red-600 font-bold">₹{book.price}</span>
                  <span className="line-through text-gray-500 text-sm">₹{book.originalPrice}</span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}

const NewArrivalsSection2_UNUSED = () => {
  return null
}

export default function BooksWagonHome() {
  const [cartItems, setCartItems] = useState(0)
  const [searchQuery, setSearchQuery] = useState("")
  const navIdMap = {
    "New Arrivals": "new-arrivals",
    "Box Sets": "box-sets",
    "Bestsellers": "bestsellers",
    "Fiction Books": "fiction-books",
    "Award Winners": "award-winners",
    "Featured Authors": "featured-authors",
    "Today's Deal": "todays-deal",
    "Request a Book": "request-a-book",
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 sticky top-0 bg-white z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-6">
            {/* Logo */}
            <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0">
              <Image
                src="https://ik.imagekit.io/kherwalbazaar/New%20LogoDF.jpg?updatedAt=1761990520053"
                alt="Logo"
                width={80}
                height={80}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Search Bar */}
            <div className="flex-1 mx-6 max-w-2xl">
              <div suppressHydrationWarning className="flex shadow-sm">
                <input
                  type="text"
                  placeholder="Search By Title, Author, Publisher Or ISBN"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-sm focus:outline-none"
                />
                <button className="bg-red-600 text-white px-6 py-3 hover:bg-red-700 flex items-center justify-center">
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-6 ml-6">
              <div className="flex items-center gap-2 cursor-pointer hover:text-red-600 transition">
                <User className="w-5 h-5" />
                <span className="text-sm font-medium">My Account</span>
              </div>
              <Heart className="w-5 h-5 cursor-pointer hover:fill-red-600 hover:text-red-600 transition" />
              <div className="relative cursor-pointer">
                <ShoppingCart className="w-5 h-5 hover:text-red-600 transition" />
                {cartItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItems}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav suppressHydrationWarning className="flex items-center gap-8 border-t border-b border-gray-200 py-4 text-sm">
            <button className="font-semibold hover:text-red-600 flex items-center gap-1 transition">
              <Menu className="w-5 h-5" />
              Book ▼
            </button>
            {[
              "New Arrivals",
              "Box Sets",
              "Bestsellers",
              "Fiction Books",
              "Award Winners",
              "Featured Authors",
              "Today's Deal",
              "Request a Book",
            ].map((item) => (
              <a key={item} href={`#${navIdMap[item] || ''}`} className="hover:text-red-600 whitespace-nowrap transition">
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Colorful Banner Carousel */}
      <div className="bg-gradient-to-r from-teal-400 via-yellow-300 to-yellow-400 h-32 flex items-center px-4 overflow-hidden">
        <div className="flex gap-4 animate-scroll">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="flex-shrink-0 w-32 h-24 bg-white/30 rounded-lg" />
          ))}
        </div>
      </div>

      {/* Main Sections */}
      <NewArrivalsSection />
      <SimpleGridSection id="box-sets" title="Box Sets" />

      {/* Category Showcase with Gradients */}
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <CategorySection
          title="FOR READERS WHO WANT MORE THAN JUST A PLOT"
          bgGradient="bg-gradient-to-r from-blue-100 to-cyan-100"
          books={[
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
          ]}
        />
        <CategorySection
          title="HEART LEADS AND THE STORY FOLLOWS..."
          bgGradient="bg-gradient-to-r from-orange-100 to-pink-100"
          books={[
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
          ]}
        />
        <CategorySection
          title="MURDER, MAYHEM & MYSTERY SHELF"
          bgGradient="bg-gradient-to-r from-purple-200 to-pink-200"
          books={[
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
          ]}
        />
      </div>

      {/* Promo Sections */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-3 gap-6">
            <PromobannerSection
              title="Mythology Reads"
              image1={DEFAULT_IMAGE}
              image2={DEFAULT_IMAGE}
              bgColor="bg-teal-900/80"
            />
            <PromobannerSection
              title="Hottest Read of 2025"
              image1={DEFAULT_IMAGE}
              image2={DEFAULT_IMAGE}
              bgColor="bg-teal-800/80"
            />
            <PromobannerSection
              title="Pearson Exam Prep Books & More"
              image1={DEFAULT_IMAGE}
              image2={DEFAULT_IMAGE}
              bgColor="bg-teal-700/80"
            />
          </div>
        </div>
      </div>

      {/* Category Icons */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center px-8">
            {[
              { icon: "⭐", label: "Best Seller" },
              { icon: "🏆", label: "Award Winners" },
              { icon: "📦", label: "Box Sets" },
              { icon: "🌍", label: "International Best Seller" },
              { icon: "📚", label: "New Arrivals" },
              { icon: "📖", label: "Fictions Books" },
              { icon: "🧒", label: "Children Books" },
              { icon: "💭", label: "Comic Books" },
              { icon: "🃏", label: "Tarot Cards" },
            ].map((item, idx) => (
              <div key={idx} className="text-center cursor-pointer hover:text-red-600 transition">
                <div className="text-4xl mb-2">{item.icon}</div>
                <p className="text-xs font-semibold text-gray-700">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Manga Multiverse Hero */}
      <div className="bg-gradient-to-r from-pink-200 via-purple-400 to-blue-500 py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute w-96 h-96 bg-white rounded-full -top-48 -left-48" />
          <div className="absolute w-64 h-64 bg-white rounded-full -bottom-32 -right-32" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex gap-4 flex-wrap">
              {[...Array(6)].map((_, i) => (
                <Image
                  key={i}
                  src={DEFAULT_IMAGE}
                  alt="manga"
                  width={144}
                  height={192}
                  className="rounded-lg shadow-lg"
                />
              ))}
            </div>
            <div className="text-white ml-12">
              <h2 className="text-5xl font-bold leading-tight mb-4">WELCOME TO THE MANGA MULTIVERSE</h2>
              <p className="text-xl font-semibold">Explore infinite anime & manga worlds</p>
            </div>
          </div>
        </div>
      </div>

      {/* Best Sellers Section */}
      <BestSellersSection />
      <SimpleGridSection id="fiction-books" title="Fiction Books" />
      <SimpleGridSection id="award-winners" title="Award Winners" />
      <SimpleGridSection id="featured-authors" title="Featured Authors" />
      <SimpleGridSection id="todays-deal" title="Today's Deal" />
      <SimpleGridSection id="request-a-book" title="Request a Book" />

      {/* International Bestsellers */}
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-serif">International Bestseller</h2>
            <a href="#" className="text-red-600 font-semibold hover:underline">
              See All
            </a>
          </div>
          <div className="grid grid-cols-4 gap-6">
            {internationalBestsellers.map((book, idx) => (
              <div key={idx} className="group">
                <div className="relative mb-4 bg-gray-100 rounded-lg overflow-hidden aspect-[3/4]">
                  <Image
                    src={DEFAULT_IMAGE}
                    alt={book.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute top-3 right-3 bg-red-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-sm">
                    {book.discount}%
                  </div>
                </div>
                <h3 className="font-serif text-sm font-semibold mb-1 line-clamp-2">{book.title}</h3>
                <p className="text-gray-600 text-xs mb-3">{book.author}</p>
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">
                      ★
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Halloween Books */}
      <HalloweenBooksSection />

      {/* Now Trending */}
      <TrendingSection />

      {/* Category Sections at Bottom */}
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6 mb-8">
        <CategorySection
          title="BOOKS THAT GIVES GIGGLES, GASPS AND GREAT IDEAS"
          bgGradient="bg-gradient-to-r from-pink-100 to-purple-100"
          books={[
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
          ]}
        />
        <CategorySection
          title="THINK, PLAY AND LEARN"
          bgGradient="bg-gradient-to-r from-orange-100 to-yellow-100"
          books={[
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
          ]}
        />
        <CategorySection
          title="THRILL, DRAMA, LOVE AND ACTION"
          bgGradient="bg-gradient-to-r from-blue-100 to-cyan-100"
          books={[
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
            DEFAULT_IMAGE,
          ]}
        />
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-400">© 2025 Books Wagon. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
