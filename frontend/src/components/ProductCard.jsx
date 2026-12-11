import { Link } from 'react-router-dom'
import AddToCartButton from './AddToCartButton'
import { formatPrice } from '../lib/format'
import { ImageIcon } from './icons'

export function StockBadge({ stock, className = '' }) {
  if (stock == null) return null
  if (stock < 1) {
    return (
      <span className={`inline-flex items-center gap-1.5 rounded-full bg-brick-50 px-2.5 py-1 text-[11px] font-semibold text-brick-600 ring-1 ring-brick-100 ${className}`}>
        <span className="h-1.5 w-1.5 rounded-full bg-brick-500" />
        Out of stock
      </span>
    )
  }
  if (stock <= 5) {
    return (
      <span className={`inline-flex items-center gap-1.5 rounded-full bg-honey-50 px-2.5 py-1 text-[11px] font-semibold text-honey-700 ring-1 ring-honey-200/70 ${className}`}>
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-honey-500" />
        Only {stock} left
      </span>
    )
  }
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full bg-olive-50 px-2.5 py-1 text-[11px] font-semibold text-olive-700 ring-1 ring-olive-200/70 ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-olive-500" />
      In stock
    </span>
  )
}

export default function ProductCard({ product }) {
  const outOfStock = product.stock != null && Number(product.stock) < 1

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-sand-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-200 hover:shadow-xl hover:shadow-accent-600/10">
      <Link to={`/product/${product._id}`} className="relative block focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-200" aria-label={`View ${product.name}`}>
        <div className="relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br from-sand-50 via-white to-accent-50/60 p-5">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              loading="lazy"
              className={`max-h-full w-auto object-contain drop-shadow-sm transition duration-500 group-hover:scale-110 group-hover:-rotate-1 ${outOfStock ? 'opacity-50 grayscale' : ''}`}
            />
          ) : (
            <span className="flex flex-col items-center gap-2 text-sm text-sand-400">
              <ImageIcon className="h-10 w-10" />
              No image
            </span>
          )}
          {product.category && (
            <span className="absolute top-3 left-3 max-w-[60%] truncate rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-sand-600 uppercase shadow-sm ring-1 ring-sand-200/80 backdrop-blur">
              {product.category}
            </span>
          )}
          <StockBadge stock={product.stock} className="absolute top-3 right-3 shadow-sm" />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 pt-4">
        <Link to={`/product/${product._id}`} className="block focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-200 rounded-lg">
          <h2 className="line-clamp-2 min-h-10 text-[15px] leading-snug font-semibold text-sand-900 transition group-hover:text-accent-700">
            {product.name}
          </h2>
        </Link>
        {product.description && (
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-sand-500">{product.description}</p>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div className="leading-none">
            <p className="font-display text-lg font-bold text-sand-900">{formatPrice(product.price)}</p>
            <p className="mt-1 text-[11px] font-medium text-sand-400">
              {product.stock != null ? `${product.stock} available` : ''}
            </p>
          </div>
          <AddToCartButton product={product} variant="card" />
        </div>
      </div>
    </article>
  )
}
