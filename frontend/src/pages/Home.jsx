import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../features/products/productsSlice'
import ProductCard from '../components/ProductCard'
import {
  AlertIcon,
  ArrowRightIcon,
  PackageIcon,
  ReturnIcon,
  SearchIcon,
  ShieldIcon,
  SparklesIcon,
  TagIcon,
  TruckIcon,
  XIcon,
  LockIcon,
} from '../components/icons'

function ProductSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-sand-200/90 bg-white shadow-sm">
      <div className="h-52 animate-pulse bg-sand-100" />
      <div className="space-y-3 p-5">
        <div className="h-4 w-4/5 animate-pulse rounded-full bg-sand-100" />
        <div className="h-3 w-3/5 animate-pulse rounded-full bg-sand-100" />
        <div className="flex items-center justify-between pt-2">
          <div className="h-5 w-16 animate-pulse rounded-full bg-sand-100" />
          <div className="h-10 w-28 animate-pulse rounded-xl bg-sand-100" />
        </div>
      </div>
    </div>
  )
}

const PERKS = [
  { icon: TruckIcon, title: 'Free shipping over $75', text: 'Tracked delivery, straight to your door.' },
  { icon: ShieldIcon, title: 'Account-secure cart', text: 'Your cart follows you between devices.' },
  { icon: ReturnIcon, title: '30-day returns', text: 'Easy, no-questions returns.' },
  { icon: SparklesIcon, title: 'Curated essentials', text: 'A small catalog, picked with care.' },
]

export default function Home() {
  const dispatch = useDispatch()
  const { items: products, loading, error } = useSelector((state) => state.products)
  const { user } = useSelector((state) => state.auth)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('default')

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  const categories = useMemo(() => {
    const counts = new Map()
    for (const p of products) {
      const c = p.category || 'uncategorized'
      counts.set(c, (counts.get(c) || 0) + 1)
    }
    return [{ name: 'all', count: products.length }, ...[...counts.entries()].map(([name, count]) => ({ name, count }))]
  }, [products])

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase()
    return products
      .filter((p) => category === 'all' || (p.category || 'uncategorized') === category)
      .filter(
        (p) =>
          !term ||
          p.name.toLowerCase().includes(term) ||
          (p.description || '').toLowerCase().includes(term),
      )
      .slice()
      .sort((a, b) => {
        if (sort === 'price-asc') return a.price - b.price
        if (sort === 'price-desc') return b.price - a.price
        if (sort === 'name') return a.name.localeCompare(b.name)
        if (sort === 'stock') return b.stock - a.stock
        return 0
      })
  }, [products, search, category, sort])

  const hasActiveFilters = search.trim() !== '' || category !== 'all'
  const clearFilters = () => {
    setSearch('')
    setCategory('all')
  }

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="animate-fade-up relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-sand-950 via-accent-950 to-cocoa-900 text-white shadow-2xl shadow-accent-950/25">
        <div className="pointer-events-none absolute -top-24 right-[8%] h-72 w-72 rounded-full bg-clay-500/25 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-32 -left-10 h-80 w-80 rounded-full bg-accent-500/30 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.13] [background-image:radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] [background-size:26px_26px]" aria-hidden="true" />

        <div className="relative px-6 py-10 sm:px-10 sm:py-14">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-accent-200 uppercase ring-1 ring-white/15 backdrop-blur">
            <SparklesIcon className="h-3.5 w-3.5" />
            Fresh from the catalog
          </span>
          <h1 className="mt-5 max-w-2xl font-display text-3xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">
            Find your next{' '}
            <span className="bg-gradient-to-r from-accent-300 via-cocoa-300 to-clay-300 bg-clip-text text-transparent">
              everyday essential.
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-accent-100/90 sm:text-base">
            Browse the full catalog as a guest — and when something catches your eye, sign in and it lands in your
            cart automatically.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#catalog"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-accent-700 shadow-lg shadow-sand-950/20 transition hover:bg-accent-50"
            >
              Browse products
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            {!user && (
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20"
              >
                <LockIcon className="h-4 w-4" />
                Sign in to shop your cart
              </Link>
            )}
          </div>

          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            {[
              { value: loading ? '…' : String(products.length), label: 'Products' },
              { value: loading ? '…' : String(Math.max(categories.length - 1, 0)), label: 'Categories' },
              { value: '$75+', label: 'Free shipping' },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-2xl font-bold">{stat.value}</dd>
                <dd className="text-xs font-medium tracking-wide text-accent-200 uppercase">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Perks ---------- */}
      <section className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Shopping benefits">
        {PERKS.map(({ icon: Icon, title, text }, i) => (
          <div
            key={title}
            className="animate-fade-up flex items-center gap-3.5 rounded-2xl border border-sand-200/90 bg-white px-4 py-3.5 shadow-sm transition hover:border-accent-200 hover:shadow-md hover:shadow-accent-600/5"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent-50 to-cocoa-50 text-accent-600 ring-1 ring-accent-100">
              <Icon className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-sand-900">{title}</span>
              <span className="block text-xs leading-snug text-sand-500">{text}</span>
            </span>
          </div>
        ))}
      </section>

      {/* ---------- Catalog ---------- */}
      <section id="catalog" className="mt-10 scroll-mt-32">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-accent-600 uppercase">Catalog</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-sand-900 sm:text-3xl">
              Shop products
            </h2>
          </div>
          {!loading && !error && (
            <p className="text-sm text-sand-500" aria-live="polite">
              Showing <span className="font-semibold text-sand-800">{visible.length}</span> of {products.length}{' '}
              products
            </p>
          )}
        </div>

        {!user && (
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-honey-200/80 bg-honey-50 px-4 py-3.5 text-sm text-honey-900 sm:items-center">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-honey-100 text-honey-600">
              <LockIcon className="h-4 w-4" />
            </span>
            <p className="leading-relaxed">
              <span className="font-semibold">Browsing as a guest.</span> You can explore everything freely —
              you&apos;ll just need to{' '}
              <Link to="/login" className="font-semibold text-accent-700 underline underline-offset-2 hover:text-accent-600">
                sign in
              </Link>{' '}
              before adding items to your cart.
            </p>
          </div>
        )}

        {/* Toolbar */}
        <div className="mt-5 rounded-3xl border border-sand-200/90 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Search products</span>
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-sand-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or description…"
                type="search"
                className="w-full rounded-2xl border border-sand-200 bg-sand-50 py-3 pr-10 pl-11 text-sm text-sand-900 placeholder:text-sand-400 transition outline-none focus:border-accent-400 focus:bg-white focus:ring-4 focus:ring-accent-100"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1.5 text-sand-400 transition hover:bg-sand-100 hover:text-sand-700"
                >
                  <XIcon className="h-4 w-4" />
                </button>
              )}
            </label>
            <label className="relative shrink-0">
              <span className="sr-only">Sort products</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full cursor-pointer appearance-none rounded-2xl border border-sand-200 bg-sand-50 py-3 pr-10 pl-4 text-sm font-medium text-sand-700 transition outline-none focus:border-accent-400 focus:bg-white focus:ring-4 focus:ring-accent-100 lg:w-52"
              >
                <option value="default">Sort: Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="name">Name: A to Z</option>
                <option value="stock">Most in stock</option>
              </select>
              <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-sand-400">▾</span>
            </label>
          </div>

          {/* Category pills */}
          <div className="no-scrollbar -mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter by category">
            {categories.map(({ name, count }) => {
              const active = category === name
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setCategory(name)}
                  aria-pressed={active}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap capitalize transition ${
                    active
                      ? 'bg-gradient-to-r from-accent-600 to-cocoa-600 text-white shadow-md shadow-accent-600/25'
                      : 'bg-sand-100 text-sand-600 hover:bg-accent-50 hover:text-accent-700'
                  }`}
                >
                  <TagIcon className="h-3.5 w-3.5" />
                  {name === 'all' ? 'All products' : name}
                  <span className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none ${active ? 'bg-white/20' : 'bg-white text-sand-400'}`}>
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="stagger mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-label="Loading products">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="animate-fade-up mt-8 rounded-3xl border border-brick-200 bg-brick-50 px-6 py-10 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brick-100 text-brick-500">
              <AlertIcon className="h-7 w-7" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-brick-900">Couldn&apos;t load products</h3>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-brick-700">{error}</p>
            <button
              type="button"
              onClick={() => dispatch(fetchProducts())}
              className="mt-5 rounded-full bg-brick-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brick-600/25 transition hover:bg-brick-500"
            >
              Try again
            </button>
          </div>
        ) : visible.length === 0 ? (
          <div className="animate-fade-up mt-8 rounded-3xl border border-dashed border-sand-300 bg-white/60 px-6 py-14 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sand-100 text-sand-400">
              <PackageIcon className="h-8 w-8" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-sand-900">No products match your filters</h3>
            <p className="mx-auto mt-1.5 max-w-sm text-sm text-sand-500">
              {hasActiveFilters
                ? 'Try a different search term or category.'
                : 'The catalog is empty right now — check back soon.'}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 rounded-full bg-accent-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-accent-600/25 transition hover:bg-accent-500"
              >
                Clear all filters
              </button>
            )}
          </div>
        ) : (
          <div className="stagger mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}
