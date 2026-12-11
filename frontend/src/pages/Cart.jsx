import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE, formatPrice } from '../lib/format'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CartIcon,
  CheckIcon,
  LockIcon,
  MinusIcon,
  PlusIcon,
  ShieldIcon,
  TrashIcon,
  TruckIcon,
} from '../components/icons'

export default function Cart() {
  const { items, count, total, setQty, removeFromCart, clearCart } = useCart()
  const { user } = useSelector((state) => state.auth)
  const toast = useToast()
  const [placing, setPlacing] = useState(false)
  const [order, setOrder] = useState(null) // { id, total, count } snapshot taken before clearing

  const shipping = total === 0 || total >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
  const grandTotal = total + shipping
  const awayFromFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - total)
  const progress = useMemo(
    () => Math.min(100, Math.round((total / FREE_SHIPPING_THRESHOLD) * 100)),
    [total],
  )

  const checkout = () => {
    if (placing || items.length === 0) return
    setPlacing(true)
    // Simulate placing the order, then keep a snapshot for the confirmation screen.
    setTimeout(() => {
      setOrder({ id: `MS-${Date.now().toString().slice(-8)}`, total: grandTotal, count })
      clearCart()
      setPlacing(false)
      toast.success('Order placed', 'Thank you for shopping with Mini Shop.')
    }, 900)
  }

  const handleClear = () => {
    if (window.confirm('Remove all items from your cart?')) {
      clearCart()
      toast.info('Cart cleared', 'All items were removed from your cart.')
    }
  }

  if (order) {
    return (
      <div className="animate-fade-up mx-auto max-w-lg py-10 text-center sm:py-16">
        <span className="animate-ring-pop mx-auto grid h-20 w-20 place-items-center rounded-full bg-olive-100 ring-8 ring-olive-50">
          <svg viewBox="0 0 24 24" className="h-10 w-10 text-olive-600" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path className="animate-check-draw" d="m4.8 12.6 4.9 4.9L19.2 6.8" />
          </svg>
        </span>
        <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-sand-900">Order placed!</h1>
        <p className="mt-2 text-sm leading-relaxed text-sand-500 sm:text-base">
          Thanks{user?.name ? `, ${user.name.split(' ')[0]}` : ''} — order{' '}
          <span className="font-bold text-sand-800">#{order.id}</span> is confirmed for{' '}
          <span className="font-bold text-sand-800">{formatPrice(order.total)}</span> ({order.count}{' '}
          item{order.count === 1 ? '' : 's'}).
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-600 to-cocoa-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent-600/25 transition hover:brightness-110"
        >
          Continue shopping
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="animate-fade-up mx-auto max-w-lg py-10 text-center sm:py-16">
        <span className="animate-float-slow mx-auto grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-accent-50 to-cocoa-100 text-accent-500 ring-1 ring-accent-100">
          <CartIcon className="h-11 w-11" />
        </span>
        <h1 className="mt-6 font-display text-2xl font-bold tracking-tight text-sand-900 sm:text-3xl">
          Your cart is empty
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-sand-500 sm:text-base">
          Nothing here yet. Browse the catalog and add a few everyday essentials
          {user ? '' : ' — your cart will be saved to your account'}.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-600 to-cocoa-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent-600/25 transition hover:brightness-110"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Browse products
        </Link>
      </div>
    )
  }

  return (
    <div className="animate-fade-up">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-accent-600 uppercase">Checkout</p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-sand-900 sm:text-3xl">
            Your cart{' '}
            <span className="text-lg font-semibold text-sand-400">
              ({count} item{count === 1 ? '' : 's'})
            </span>
          </h1>
        </div>
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-600 transition hover:underline">
          <ArrowLeftIcon className="h-4 w-4" />
          Continue shopping
        </Link>
      </div>

      <div className="mt-7 grid items-start gap-6 lg:grid-cols-[1fr_380px]">
        {/* Items */}
        <ul className="overflow-hidden rounded-3xl border border-sand-200/90 bg-white shadow-sm">
          {items.map((item) => (
            <li key={item.id} className="flex flex-wrap items-center gap-4 border-b border-sand-100 p-4 last:border-b-0 sm:p-5">
              <Link
                to={`/product/${item.id}`}
                className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-sand-50 to-accent-50/60 p-2 ring-1 ring-sand-100"
                aria-label={`View ${item.title}`}
              >
                {item.image ? (
                  <img src={item.image} alt="" className="max-h-full w-auto object-contain" />
                ) : (
                  <CartIcon className="h-7 w-7 text-sand-300" />
                )}
              </Link>

              <div className="min-w-40 flex-1">
                <Link to={`/product/${item.id}`} className="line-clamp-2 text-sm leading-snug font-semibold text-sand-900 transition hover:text-accent-700">
                  {item.title}
                </Link>
                <p className="mt-1 text-sm text-sand-500">
                  {formatPrice(item.price)} each
                  {item.stock != null && item.stock <= 5 && item.stock > 0 && (
                    <span className="ml-2 font-medium text-honey-600">Only {item.stock} left</span>
                  )}
                </p>
              </div>

              <div className="inline-flex items-center rounded-full border border-sand-200 bg-sand-50 p-1">
                <button
                  type="button"
                  onClick={() => setQty(item.id, item.qty - 1)}
                  aria-label={item.qty === 1 ? `Remove ${item.title}` : `Decrease quantity of ${item.title}`}
                  className="grid h-8 w-8 place-items-center rounded-full bg-white text-sand-700 shadow-sm ring-1 ring-sand-200 transition hover:text-accent-700"
                >
                  <MinusIcon className="h-3.5 w-3.5" />
                </button>
                <span className="w-9 text-center text-sm font-bold text-sand-900 tabular-nums" aria-live="polite">
                  {item.qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty(item.id, item.qty + 1)}
                  disabled={item.stock != null && item.qty >= item.stock}
                  aria-label={`Increase quantity of ${item.title}`}
                  className="grid h-8 w-8 place-items-center rounded-full bg-white text-sand-700 shadow-sm ring-1 ring-sand-200 transition hover:text-accent-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <PlusIcon className="h-3.5 w-3.5" />
                </button>
              </div>

              <p className="w-20 text-right font-display text-[15px] font-bold text-sand-900 tabular-nums">
                {formatPrice(item.price * item.qty)}
              </p>

              <button
                type="button"
                onClick={() => removeFromCart(item.id)}
                aria-label={`Remove ${item.title} from cart`}
                className="grid h-9 w-9 place-items-center rounded-full text-sand-400 transition hover:bg-brick-50 hover:text-brick-600"
              >
                <TrashIcon className="h-4.5 w-4.5" />
              </button>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <aside className="rounded-3xl border border-sand-200/90 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-32">
          <h2 className="font-display text-lg font-bold text-sand-900">Order summary</h2>

          <div className="mt-5 rounded-2xl bg-sand-50 p-4 ring-1 ring-sand-100">
            {awayFromFreeShipping > 0 ? (
              <>
                <p className="flex items-center gap-2 text-[13px] leading-snug text-sand-600">
                  <TruckIcon className="h-4 w-4 shrink-0 text-accent-500" />
                  You&apos;re <span className="font-bold text-sand-900">{formatPrice(awayFromFreeShipping)}</span> away
                  from free shipping
                </p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-sand-200">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent-500 to-cocoa-500 transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </>
            ) : (
              <p className="flex items-center gap-2 text-[13px] font-semibold text-olive-700">
                <CheckIcon className="h-4 w-4 shrink-0" />
                You&apos;ve unlocked free shipping!
              </p>
            )}
          </div>

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-sand-500">Subtotal ({count} item{count === 1 ? '' : 's'})</dt>
              <dd className="font-semibold text-sand-800 tabular-nums">{formatPrice(total)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-sand-500">Shipping</dt>
              <dd className="font-semibold text-sand-800 tabular-nums">
                {shipping === 0 ? <span className="text-olive-600">Free</span> : formatPrice(shipping)}
              </dd>
            </div>
            <div className="flex items-center justify-between border-t border-sand-100 pt-3.5 text-base">
              <dt className="font-bold text-sand-900">Total</dt>
              <dd className="font-display text-xl font-extrabold text-sand-900 tabular-nums">{formatPrice(grandTotal)}</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={checkout}
            disabled={placing}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-accent-600 to-cocoa-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent-600/25 transition hover:brightness-110 active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
          >
            {placing ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" aria-hidden="true" />
                Placing your order…
              </>
            ) : (
              <>
                <LockIcon className="h-4 w-4" />
                Place order · {formatPrice(grandTotal)}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleClear}
            disabled={placing}
            className="mt-2.5 w-full rounded-2xl px-5 py-2.5 text-sm font-medium text-sand-400 transition hover:bg-brick-50 hover:text-brick-600 disabled:opacity-50"
          >
            Clear cart
          </button>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-sand-400">
            <ShieldIcon className="h-4 w-4" />
            Secure checkout · Signed in as {user?.name || 'you'}
          </p>
        </aside>
      </div>
    </div>
  )
}
