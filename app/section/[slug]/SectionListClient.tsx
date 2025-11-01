"use client"

import { useState } from "react"
import Image from "next/image"
import type { Product } from "../../../lib/product"

const DEFAULT_IMAGE = "https://ik.imagekit.io/kherwalbazaar/KHERWAL%20BAZAAR/Dular%20Book.png?updatedAt=1762006359972"

export default function SectionListClient({ items }: { items: Product[] }) {
  const [selected, setSelected] = useState<Product | null>(null)

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
        {items.map((book) => (
          <div key={book.id} className="group bg-white rounded-lg p-3 md:p-4 cursor-pointer" onClick={() => setSelected(book)}>
            <div className="relative mb-4 bg-gray-100 rounded-lg overflow-hidden aspect-[3/4]">
              <Image
                src={book.image || DEFAULT_IMAGE}
                alt={book.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform"
              />
              {typeof book.discount === 'number' && book.discount > 0 && (
                <div className="absolute top-3 right-3 bg-red-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-sm">
                  {book.discount}%
                </div>
              )}
            </div>
            <h3 className="font-serif text-sm font-semibold mb-1 line-clamp-2">{book.title}</h3>
            {book.author && <p className="text-gray-600 text-xs mb-3">{book.author}</p>}
            <div className="flex gap-2">
              <span className="text-red-600 font-bold">₹{book.price}</span>
              {typeof book.originalPrice === 'number' && book.originalPrice > 0 && (
                <span className="line-through text-gray-500 text-sm">₹{book.originalPrice}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60" onClick={() => setSelected(null)}>
          <div className="bg-white w-[95vw] md:w-[90vw] max-w-3xl max-h-[90vh] rounded-md md:rounded-lg shadow-lg overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="flex flex-col md:flex-row">
              <div className="relative md:w-1/2 w-full md:min-h-[360px] min-h-[240px] bg-white">
                <Image src={selected.image || DEFAULT_IMAGE} alt={selected.title} fill className="object-contain p-2" />
              </div>
              <div className="md:w-1/2 w-full p-4 md:p-6">
                <h3 className="text-2xl font-serif font-bold mb-2">{selected.title}</h3>
                {selected.author && <p className="text-gray-600 mb-4">by {selected.author}</p>}
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-red-600 text-2xl font-bold">₹{selected.price}</span>
                  {typeof selected.originalPrice === 'number' && selected.originalPrice > 0 && (
                    <span className="line-through text-gray-500">₹{selected.originalPrice}</span>
                  )}
                  {typeof selected.discount === 'number' && selected.discount > 0 && (
                    <span className="text-sm bg-red-600 text-white px-2 py-1 rounded">{selected.discount}% OFF</span>
                  )}
                </div>
                {selected.category && <p className="text-sm text-gray-700 mb-2">Category: {selected.category}</p>}
                {selected.country && <p className="text-sm text-gray-700 mb-6">Country: {selected.country}</p>}
                <div className="flex gap-3">
                  <button
                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                    onClick={() => {
                      const phone = '919583252256'
                      const lines = [
                        'I want to buy this book',
                        '',
                        `Title: ${selected.title}`,
                        selected.author ? `Author: ${selected.author}` : undefined,
                        `Price: ₹${selected.price}`,
                        typeof selected.originalPrice === 'number' && selected.originalPrice > 0 ? `MRP: ₹${selected.originalPrice}` : undefined,
                        typeof selected.discount === 'number' && selected.discount > 0 ? `Discount: ${selected.discount}%` : undefined,
                        selected.category ? `Category: ${selected.category}` : undefined,
                      ].filter(Boolean).join('\n')
                      const url = `https://wa.me/${phone}?text=${encodeURIComponent(lines)}`
                      window.open(url, '_blank')
                    }}
                  >
                    Add to Cart
                  </button>
                  <button className="border px-4 py-2 rounded" onClick={() => setSelected(null)}>Close</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
