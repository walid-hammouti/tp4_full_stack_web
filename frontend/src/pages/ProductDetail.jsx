import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProduct, fetchProducts } from '../features/products/productsSlice'
import ProductCard, { StockBadge } from '../components/ProductCard'
import AddToCartButton from '../components/AddToCartButton'
import { useAddToCart } from '../hooks/useAddToCart'
import { formatPrice } from '../lib/format'
import {
  AlertIcon,
  ArrowLeftIcon,
  ImageIcon,
  LockIcon,
  MinusIcon,
  PlusIcon,
  ReturnIcon,
  ShieldIcon,
  TruckIcon,
} from '../components/icons'

export default function ProductDetail() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { selected: product, items: products, loading, error } = useSelector((state) => state.products)
  const { isAuthenticated } = useAddToCart()
  const [qty, setQty] = useState(1)

  useEffect(() => {
    setQty(1)
    dispatch(fetchProduct(id))
    dispatch(fetchProducts())
  }, [dispatch, id])

  const stock = product?.stock != null ? Number(product.stock) : null
  const related = (product?.category ? products.filter((p) => p.category === product.category && p._id !== product._id) : []).slice(0, 4)

  if (error) {
    return (
      <div className="animate-fade-up mx-auto max-w-lg py-16 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brick-100 text-brick-500">
          <AlertIcon className="h-8 w-8" />
        </span>
        <h1 className="mt-5 font-display text-xl font-bold text-sand-900">This product couldn&apos;t be loaded</h1>
        <p className="mt-2 text-sm text-sand-500">{error}</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => dispatch(fetchProduct(id))}
            className="rounded-full bg-accent-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-accent-600/25 transition hover:bg-accent-500"
          >
            Try again
          </button>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-sand-300 bg-white px-5 py-2.5 text-sm font-semibold text-sand-700 transition hover:border-accent-300 hover:text-accent-700"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            Back to products
          </Link>
        </div>
      </div>
    )
  }

  if (loading || !product) {
    return (
      <div className="animate-fade-up" aria-label="Loading product">
        <div className="h-4 w-40 animate-pulse rounded-full bg-sand-200" />
        <div className="mt-4 grid gap-8 rounded-[2rem] border border-sand-200/90 bg-white p-6 shadow-sm md:grid-cols-2 sm:p-10">
          <div className="h-80 animate-pulse rounded-3xl bg-sand-100" />
          <div className="space-y-4 py-2">
            <div className="h-3 w-24 animate-pulse rounded-full bg-sand-100" />
            <div className="h-8 w-4/5 animate-pulse rounded-full bg-sand-100" />
            <div className="h-4 w-32 animate-pulse rounded-full bg-sand-100" />
            <div className="space-y-2 pt-2">
              <div className="h-3.5 w-full animate-pulse rounded-full bg-sand-100" />
              <div className="h-3.5 w-11/12 animate-pulse rounded-full bg-sand-100" />
              <div className="h-3.5 w-2/3 animate-pulse rounded-full bg-sand-100" />
            </div>
            <div className="h-8 w-28 animate-pulse rounded-full bg-sand-100 pt-2" />
            <div className="h-12 w-56 animate-pulse rounded-2xl bg-sand-100" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <nav aria-label="Breadcrumb" className="animate-fade-up flex flex-wrap items-center gap-1.5 text-sm text-sand-500">
        <Link to="/" className="inline-flex items-center gap-1.5 font-medium text-accent-600 transition hover:text-accent-500 hover:underline">
          <ArrowLeftIcon className="h-4 w-4" />
          Products
        </Link>
        {product.category && (
          <>
            <span aria-hidden="true" className="text-sand-300">/</span>
            <span className="capitalize">{product.category}</span>
          </>
        )}
        <span aria-hidden="true" className="text-sand-300">/</span>
        <span className="max-w-56 truncate font-medium text-sand-800 sm:max-w-md">{product.name}</span>
      </nav>

      <div className="animate-fade-up mt-5 grid gap-8 rounded-[2rem] border border-sand-200/90 bg-white p-6 shadow-sm sm:p-10 md:grid-cols-2" style={{ animationDelay: '60ms' }}>
        <div className="relative flex min-h-80 items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-sand-50 via-white to-accent-50/70 p-8 ring-1 ring-sand-100">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className={`max-h-96 w-auto object-contain drop-shadow-md transition duration-500 hover:scale-105 ${stock != null && stock < 1 ? 'opacity-50 grayscale' : ''}`}
            />
          ) : (
            <span className="flex flex-col items-center gap-2 text-sand-400">
              <ImageIcon className="h-14 w-14" />
              No image available
            </span>
          )}
          {product.category && (
            <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-sand-600 uppercase shadow-sm ring-1 ring-sand-200/80 backdrop-blur">
              {product.category}
            </span>
          )}
        </div>

        <div className="flex flex-col">
          {product.category && (
            <p className="text-xs font-bold tracking-[0.18em] text-accent-600 uppercase">{product.category}</p>
          )}
          <h1 className="mt-2 font-display text-2xl leading-tight font-bold tracking-tight text-sand-900 sm:text-3xl">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <StockBadge stock={product.stock} />
            {stock != null && stock > 5 && (
              <span className="text-sm text-sand-400">{stock} available</span>
            )}
            {stock != null && stock >= 1 && stock <= 5 && (
              <span className="text-sm text-sand-400">Order soon — selling fast</span>
            )}
          </div>

          {product.description && (
            <p className="mt-5 leading-relaxed text-sand-600">{product.description}</p>
          )}

          <p className="mt-6 font-display text-3xl font-extrabold text-sand-900">{formatPrice(product.price)}</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="inline-flex items-center self-start rounded-2xl border border-sand-200 bg-sand-50 p-1">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                disabled={qty <= 1 || (stock != null && stock < 1)}
                aria-label="Decrease quantity"
                className="grid h-10 w-10 place-items-center rounded-xl bg-white text-sand-700 shadow-sm ring-1 ring-sand-200 transition hover:text-accent-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <MinusIcon className="h-4 w-4" />
              </button>
              <span className="w-12 text-center text-base font-bold text-sand-900 tabular-nums" aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => (stock != null ? Math.min(Math.max(stock, 1), q + 1) : q + 1))}
                disabled={stock != null && qty >= stock}
                aria-label="Increase quantity"
                className="grid h-10 w-10 place-items-center rounded-xl bg-white text-sand-700 shadow-sm ring-1 ring-sand-200 transition hover:text-accent-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <PlusIcon className="h-4 w-4" />
              </button>
            </div>

            <AddToCartButton product={product} qty={qty} variant="detail" className="flex-1 sm:flex-none" />
          </div>

          {!isAuthenticated && stock != null && stock >= 1 && (
            <p className="mt-3.5 flex items-start gap-2 text-[13px] leading-relaxed text-honey-800 sm:items-center">
              <LockIcon className="mt-0.5 h-4 w-4 shrink-0 text-honey-500 sm:mt-0" />
              You&apos;ll be asked to sign in first — this item will be added to your cart right after you do.
            </p>
          )}

          <ul className="mt-8 space-y-2.5 border-t border-sand-100 pt-6 text-sm text-sand-600">
            <li className="flex items-center gap-2.5">
              <TruckIcon className="h-5 w-5 text-accent-500" />
              Free shipping on orders over $75
            </li>
            <li className="flex items-center gap-2.5">
              <ShieldIcon className="h-5 w-5 text-accent-500" />
              Secure cart tied to your account
            </li>
            <li className="flex items-center gap-2.5">
              <ReturnIcon className="h-5 w-5 text-accent-500" />
              Free 30-day returns
            </li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-xl font-bold tracking-tight text-sand-900 sm:text-2xl">You may also like</h2>
          <div className="stagger mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
