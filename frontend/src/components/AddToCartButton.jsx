import { useEffect, useRef, useState } from 'react'
import { useAddToCart } from '../hooks/useAddToCart'
import { CartIcon, CheckIcon, LockIcon } from './icons'

const VARIANTS = {
  card: 'rounded-xl px-3.5 py-2.5 text-[13px]',
  detail: 'w-full rounded-2xl px-6 py-3.5 text-sm sm:w-auto sm:min-w-56',
}

/**
 * Auth-gated add-to-cart button used everywhere a product can be added.
 * Guests see a lock + "Sign in to add" and get the sign-in prompt modal;
 * signed-in users add instantly with a brief "Added" confirmation.
 */
export default function AddToCartButton({ product, qty = 1, variant = 'card', className = '' }) {
  const { addToCartGuarded, isAuthenticated } = useAddToCart()
  const [justAdded, setJustAdded] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const outOfStock = product.stock != null && Number(product.stock) < 1

  const handleClick = () => {
    if (outOfStock || justAdded) return
    if (addToCartGuarded(product, qty)) {
      setJustAdded(true)
      timer.current = setTimeout(() => setJustAdded(false), 1800)
    }
  }

  const base = `inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-200 active:scale-[0.98] ${VARIANTS[variant] || VARIANTS.card} ${className}`

  if (outOfStock) {
    return (
      <button type="button" disabled className={`${base} cursor-not-allowed bg-sand-100 text-sand-400`}>
        Out of stock
      </button>
    )
  }

  if (!isAuthenticated) {
    return (
      <button
        type="button"
        onClick={handleClick}
        title="Sign in required to add items to your cart"
        aria-label={`Sign in to add ${product.name} to cart`}
        className={`${base} bg-white text-accent-700 shadow-sm ring-1 ring-accent-200 ring-inset hover:bg-accent-50 hover:ring-accent-300`}
      >
        <LockIcon className="h-4 w-4 shrink-0" />
        Sign in to add
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Add ${product.name} to cart`}
      aria-live="polite"
      className={`${base} text-white shadow-md shadow-accent-600/25 ${
        justAdded
          ? 'bg-olive-600 shadow-olive-600/25'
          : 'bg-gradient-to-r from-accent-600 to-cocoa-600 hover:shadow-lg hover:shadow-accent-600/30 hover:brightness-110'
      }`}
    >
      {justAdded ? (
        <>
          <CheckIcon className="animate-pop-in h-4 w-4" />
          Added
        </>
      ) : (
        <>
          <CartIcon className="h-4 w-4" />
          Add to cart
        </>
      )}
    </button>
  )
}
