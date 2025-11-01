"use client"

import { useState } from "react"
import { Search, Heart, ShoppingCart, User, Menu } from "lucide-react"
import Image from "next/image"

const NewArrivalsSection = () => {
  const books = [
    {
      id: 1,
      title: "Katabasis",
      author: "R.F. Kuang",
      price: 433,
      originalPrice: 699,
      discount: 38,
      image: "/red-book-cover-katabasis.jpg",
    },
    {
      id: 2,
      title: "GCSE Combined Science AQA",
      author: "CGP Books",
      price: 1386,
      originalPrice: 1507,
      discount: 8,
      image: "/burgundy-exam-guide.jpg",
    },
    {
      id: 3,
      title: "GCSE Combined Science AQA",
      author: "CGP Books",
      price: 2240,
      originalPrice: 2409,
      discount: 7,
      image: "/black-exam-book.jpg",
    },
    {
      id: 4,
      title: "Speech Acts",
      author: "Geeta Kapur",
      price: 736,
      originalPrice: 995,
      discount: 26,
      image: "/brown-beige-abstract-art.jpg",
    },
    {
      id: 5,
      title: "End Game",
      author: "Jeffrey Archer",
      price: 319,
      originalPrice: 499,
      discount: 36,
      image: "/teal-blue-book-cover.jpg",
    },
    {
      id: 6,
      title: "Breath",
      author: "Prem Rawat",
      price: 206,
      originalPrice: 299,
      discount: 31,
      image: "/light-blue-spiritual-book.jpg",
    },
    {
      id: 7,
      title: "One Golden Summer",
      author: "Carley Fortune",
      price: 455,
      originalPrice: 599,
      discount: 24,
      image: "/blue-beach-summer-book.jpg",
    },
    {
      id: 8,
      title: "Visual Guide Our Universe",
      author: "Susanne Stem",
      price: 363,
      originalPrice: 595,
      discount: 39,
      image: "/colorful-universe-space.jpg",
    },
  ]

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-serif">New Arrivals</h2>
          <a href="#" className="text-red-600 font-semibold hover:underline">
            See All
          </a>
        </div>
        <div className="grid grid-cols-4 gap-6">
          {books.map((book) => (
            <div key={book.id} className="group">
              <div className="relative mb-4 bg-gray-100 rounded-lg overflow-hidden aspect-[3/4]">
                <Image
                  src={book.image || "/placeholder.svg"}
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
              src={book || "/placeholder.svg"}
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
              src={img || "/placeholder.svg"}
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
  const books = [
    {
      title: "Deep Work: Rules For Focused",
      author: "Cal Newport",
      price: 271,
      originalPrice: 399,
      discount: 32,
      image: "/deep-work-minimalist-book.jpg",
    },
    {
      title: "My First Library: Boxset of 10 Board",
      author: "",
      price: 480,
      originalPrice: 750,
      discount: 36,
      image: "/colorful-kids-books.jpg",
    },
    {
      title: "Atomic Habits",
      author: "James Clear",
      price: 620,
      originalPrice: 899,
      discount: 31,
      image: "/atomic-habits-blue-orange.jpg",
    },
    {
      title: "My First Book of Patterns Pencil",
      author: "No Author",
      price: 136,
      originalPrice: 149,
      discount: 9,
      image: "/colorful-patterns-book.jpg",
    },
    {
      title: "My First 365 Coloring Book",
      author: "",
      price: 303,
      originalPrice: 399,
      discount: 24,
      image: "/365-coloring-activity.jpg",
    },
    {
      title: "Animals Tales From Panchatantra",
      author: "",
      price: 262,
      originalPrice: 349,
      discount: 25,
      image: "/panchatantra-animals.jpg",
    },
    {
      title: "1001 Ultimate Brain Booster",
      author: "",
      price: 339,
      originalPrice: 499,
      discount: 32,
      image: "/brain-booster-activities.jpg",
    },
    {
      title: "Mandala",
      author: "",
      price: 799,
      originalPrice: 963,
      discount: 17,
      image: "/placeholder.svg?height=300&width=220",
    },
  ]

  return (
    <div className="py-8 bg-gray-50">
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
                  src={book.image || "/placeholder.svg"}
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
  const books = [
    {
      title: "Ghosts of the Silent Hills",
      author: "ANITA KRISH...",
      price: 207,
      originalPrice: 249,
      discount: 17,
      image: "/placeholder.svg?height=300&width=220",
    },
    {
      title: "The Seven Year Slip",
      author: "Ashley Poston",
      price: 319,
      originalPrice: 499,
      discount: 36,
      image: "/placeholder.svg?height=300&width=220",
    },
    {
      title: "Canterville Ghost",
      author: "Oscar Wilde",
      price: 129,
      originalPrice: 0,
      discount: 0,
      image: "/placeholder.svg?height=300&width=220",
    },
    {
      title: "The Shining",
      author: "Stephen King",
      price: 383,
      originalPrice: 599,
      discount: 36,
      image: "/placeholder.svg?height=300&width=220",
    },
    {
      title: "City of Stolen Magic",
      author: "Sandhya Prab...",
      price: 333,
      originalPrice: 450,
      discount: 26,
      image: "/placeholder.svg?height=300&width=220",
    },
    {
      title: "The Witches",
      author: "Roald Dahl",
      price: 279,
      originalPrice: 399,
      discount: 30,
      image: "/placeholder.svg?height=300&width=220",
    },
    {
      title: "Rise of the School for Good and Evil",
      author: "Soman Chainani",
      price: 319,
      originalPrice: 499,
      discount: 36,
      image: "/placeholder.svg?height=300&width=220",
    },
    {
      title: "Ghost of Silent Hills",
      author: "ANITA KRISH...",
      price: 207,
      originalPrice: 249,
      discount: 17,
      image: "/placeholder.svg?height=300&width=220",
    },
  ]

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
                  src={book.image || "/placeholder.svg"}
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
  const books = [
    {
      title: "12 Years: My Messed-up Love",
      author: "CHETAN BHA...",
      price: 273,
      originalPrice: 399,
      discount: 32,
      image: "/placeholder.svg?height=300&width=220",
    },
    {
      title: "Vagabond (VIZBIG Edition), Vol. 1",
      author: "Takehiko Inoue",
      price: 1614,
      originalPrice: 2409,
      discount: 33,
      image: "/placeholder.svg?height=300&width=220",
    },
    {
      title: "The Satanic Verses",
      author: "Salman Rushdie",
      price: 1144,
      originalPrice: 1192,
      discount: 4,
      image: "/placeholder.svg?height=300&width=220",
    },
    {
      title: "Satanic Verses",
      author: "Salman Rushdie",
      price: 1340,
      originalPrice: 1675,
      discount: 20,
      image: "/placeholder.svg?height=300&width=220",
    },
    {
      title: "Yearbook Indian Poetry in English 2023",
      author: "Virta Agrawal",
      price: 349,
      originalPrice: 499,
      discount: 30,
      image: "/placeholder.svg?height=300&width=220",
    },
    {
      title: "Bailey & Love's Short Practice of P. Ronan O'Co...",
      author: "",
      price: 4353,
      originalPrice: 6497,
      discount: 33,
      image: "/placeholder.svg?height=300&width=220",
    },
    {
      title: "White Nights",
      author: "Ronald Meyer",
      price: 163,
      originalPrice: 199,
      discount: 18,
      image: "/placeholder.svg?height=300&width=220",
    },
    {
      title: "Vagabond (VIZBIG Edition), Vol. 2",
      author: "Takehiko Inoue",
      price: 1590,
      originalPrice: 2409,
      discount: 34,
      image: "/placeholder.svg?height=300&width=220",
    },
  ]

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
                  src={book.image || "/placeholder.svg"}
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

export default function BooksWagonHome() {
  const [cartItems, setCartItems] = useState(0)
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 sticky top-0 bg-white z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-6">
            {/* Logo */}
            <div className="w-20 h-20 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0">
              <div className="text-white text-center">
                <div className="text-lg font-bold">BOOKS</div>
                <div className="text-xs font-bold">WAGON</div>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex-1 mx-6 max-w-2xl">
              <div className="flex shadow-sm">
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
          <nav className="flex items-center gap-8 border-t border-b border-gray-200 py-4 text-sm">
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
              <a key={item} href="#" className="hover:text-red-600 whitespace-nowrap transition">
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

      {/* Category Showcase with Gradients */}
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <CategorySection
          title="FOR READERS WHO WANT MORE THAN JUST A PLOT"
          bgGradient="bg-gradient-to-r from-blue-100 to-cyan-100"
          books={[
            "/placeholder.svg?height=128&width=96",
            "/placeholder.svg?height=128&width=96",
            "/placeholder.svg?height=128&width=96",
            "/placeholder.svg?height=128&width=96",
          ]}
        />
        <CategorySection
          title="HEART LEADS AND THE STORY FOLLOWS..."
          bgGradient="bg-gradient-to-r from-orange-100 to-pink-100"
          books={[
            "/placeholder.svg?height=128&width=96",
            "/placeholder.svg?height=128&width=96",
            "/placeholder.svg?height=128&width=96",
            "/placeholder.svg?height=128&width=96",
          ]}
        />
        <CategorySection
          title="MURDER, MAYHEM & MYSTERY SHELF"
          bgGradient="bg-gradient-to-r from-purple-200 to-pink-200"
          books={[
            "/placeholder.svg?height=128&width=96",
            "/placeholder.svg?height=128&width=96",
            "/placeholder.svg?height=128&width=96",
            "/placeholder.svg?height=128&width=96",
          ]}
        />
      </div>

      {/* Promo Sections */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-3 gap-6">
            <PromobannerSection
              title="Mythology Reads"
              image1="/placeholder.svg?height=128&width=96"
              image2="/placeholder.svg?height=128&width=96"
              bgColor="bg-teal-900/80"
            />
            <PromobannerSection
              title="Hottest Read of 2025"
              image1="/placeholder.svg?height=128&width=96"
              image2="/placeholder.svg?height=128&width=96"
              bgColor="bg-teal-800/80"
            />
            <PromobannerSection
              title="Pearson Exam Prep Books & More"
              image1="/placeholder.svg?height=128&width=96"
              image2="/placeholder.svg?height=128&width=96"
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
                  src={`/placeholder.svg?height=192&width=144&query=manga+anime+vol+${i + 1}`}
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
            {[
              { title: "The Kid Who Came from Space", author: "Ross Welford", price: 0, discount: 24 },
              { title: "The Magic", author: "Rhonda Byrne", price: 0, discount: 38 },
              { title: "The Body Keeps the Score", author: "", price: 0, discount: 35 },
              { title: "Secrets of Divine Love", author: "H.IMAM", price: 0, discount: 30 },
              { title: "We'll Always Have Summer", author: "Jenny H", price: 0, discount: 30 },
              { title: "The Forest of Enchantment", author: "Chitra Banerjee", price: 0, discount: 36 },
              { title: "7 Habits of Highly Effective People", author: "Stephen R. Covey", price: 0, discount: 39 },
              { title: "Crime and Punishment", author: "DOSTOIEVSKY", price: 0, discount: 26 },
            ].map((book, idx) => (
              <div key={idx} className="group">
                <div className="relative mb-4 bg-gray-100 rounded-lg overflow-hidden aspect-[3/4]">
                  <Image
                    src={`/placeholder.svg?height=300&width=220&query=bestseller+${book.title.replace(/\s/g, "+")}`}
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
            "/placeholder.svg?height=128&width=96",
            "/placeholder.svg?height=128&width=96",
            "/placeholder.svg?height=128&width=96",
            "/placeholder.svg?height=128&width=96",
          ]}
        />
        <CategorySection
          title="THINK, PLAY AND LEARN"
          bgGradient="bg-gradient-to-r from-orange-100 to-yellow-100"
          books={[
            "/placeholder.svg?height=128&width=96",
            "/placeholder.svg?height=128&width=96",
            "/placeholder.svg?height=128&width=96",
            "/placeholder.svg?height=128&width=96",
          ]}
        />
        <CategorySection
          title="THRILL, DRAMA, LOVE AND ACTION"
          bgGradient="bg-gradient-to-r from-blue-100 to-cyan-100"
          books={[
            "/placeholder.svg?height=128&width=96",
            "/placeholder.svg?height=128&width=96",
            "/placeholder.svg?height=128&width=96",
            "/placeholder.svg?height=128&width=96",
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
