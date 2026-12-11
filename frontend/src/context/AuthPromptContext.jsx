import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CartIcon, LockIcon, XIcon } from '../components/icons'
import { formatPrice } from '../lib/format'
import { savePendingCartItem } from '../lib/pendingCart'

const AuthPromptContext = createContext(null)

/**
 * Shows a friendly "sign-in required" modal instead of silently bouncing the
 * visitor to /login. The product they tried to add is remembered
 * (see lib/pendingCart) and is added automatically after they authenticate.
 */
export function AuthPromptProvider({ children }) {
  const [pending, setPending] = useState(null) // { product, qty, from }
  const navigate = useNavigate()

  const close = useCallback(() => setPending(null), [])

  const promptSignIn = useCallback((product, qty = 1, from = '/') => {
    if (!product?._id) return
    savePendingCartItem(product, qty, from)
    setPending({ product, qty, from })
  }, [])

  useEffect(() => {
    if (!pending) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [pending, close])

  const goToAuth = (path) => {
    const { product, qty, from } = pending
    close()
    navigate(path, {
      state: { from: from || '/', reason: 'add-to-cart', productName: product?.name, qty },
    })
  }

  return (
    <AuthPromptContext.Provider value={{ promptSignIn, close }}>
      {children}
      {pending && (
        <div
          className="animate-overlay-in fixed inset-0 z-[80] flex items-end justify-center bg-sand-950/55 p-4 backdrop-blur-sm sm:items-center"
          onClick={close}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-prompt-title"
            className="animate-modal-in relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1.5 bg-gradient-to-r from-accent-500 via-cocoa-500 to-clay-500" />
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-3.5 right-3.5 rounded-full p-1.5 text-sand-400 transition hover:bg-sand-100 hover:text-sand-700"
            >
              <XIcon className="h-5 w-5" />
            </button>

            <div className="p-6 sm:p-7">
              <span className="animate-ring-pop mx-auto grid h-14 w-14 place-items-center rounded-full bg-honey-100 text-honey-600 ring-8 ring-honey-50">
                <LockIcon className="h-7 w-7" />
              </span>

              <h2 id="auth-prompt-title" className="mt-4 text-center font-display text-xl font-bold text-sand-900">
                Sign in to add to your cart
              </h2>
              <p className="mt-2 text-center text-sm leading-relaxed text-sand-500">
                Shopping carts are tied to your account so they stay safe across devices. Sign in and we&apos;ll add
                this item for you automatically.
              </p>

              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-sand-200 bg-sand-50 p-3">
                {pending.product.imageUrl ? (
                  <img
                    src={pending.product.imageUrl}
                    alt=""
                    className="h-14 w-14 shrink-0 rounded-xl bg-white object-contain p-1"
                  />
                ) : (
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-sand-100 text-sand-400">
                    <CartIcon className="h-6 w-6" />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-sm font-semibold text-sand-900">{pending.product.name}</p>
                  <p className="text-sm text-sand-500">
                    {formatPrice(pending.product.price)}
                    {pending.qty > 1 ? ` × ${pending.qty}` : ''}
                  </p>
                  <span className="mt-1 inline-block rounded-full bg-olive-100 px-2.5 py-0.5 text-[11px] font-semibold text-olive-700">
                    Auto-added after sign-in
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => goToAuth('/login')}
                className="mt-6 w-full rounded-2xl bg-gradient-to-r from-accent-600 to-cocoa-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent-600/25 transition hover:brightness-110 active:scale-[0.99]"
              >
                Sign in to continue
              </button>
              <button
                type="button"
                onClick={() => goToAuth('/register')}
                className="mt-2.5 w-full rounded-2xl border border-sand-300 bg-white px-5 py-3.5 text-sm font-semibold text-sand-700 transition hover:border-accent-300 hover:bg-accent-50 hover:text-accent-700"
              >
                Create a free account
              </button>
              <button
                type="button"
                onClick={close}
                className="mt-3 w-full py-1 text-sm font-medium text-sand-400 transition hover:text-sand-600"
              >
                Continue browsing as guest
              </button>
            </div>
          </div>
        </div>
      )}
    </AuthPromptContext.Provider>
  )
}

export const useAuthPrompt = () => {
  const ctx = useContext(AuthPromptContext)
  if (!ctx) throw new Error('useAuthPrompt must be used within AuthPromptProvider')
  return ctx.promptSignIn
}
