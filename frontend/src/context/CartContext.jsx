import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useSelector } from 'react-redux'

const CartContext = createContext()

const LEGACY_KEY = 'cart'

function userIdOf(user) {
  if (!user) return null
  return user._id || user.id || user.email || 'user'
}

function cartKeyFor(user) {
  const id = userIdOf(user)
  return id ? `cart:${id}` : 'cart:guest'
}

function readAuthUser() {
  try {
    return JSON.parse(localStorage.getItem('auth'))?.user ?? null
  } catch {
    return null
  }
}

function parseItems(raw) {
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function loadCart(key) {
  try {
    const scoped = localStorage.getItem(key)
    if (scoped != null) return parseItems(scoped)
    // One-time migration: adopt the old unscoped cart for the first signed-in
    // user who loads it. Guests never adopt it (they cannot add items).
    if (key !== 'cart:guest') {
      const legacy = localStorage.getItem(LEGACY_KEY)
      if (legacy != null) {
        localStorage.removeItem(LEGACY_KEY)
        return parseItems(legacy)
      }
    }
    return []
  } catch {
    return []
  }
}

function normalizeProduct(product) {
  return {
    id: product._id || product.id,
    title: product.name || product.title || 'Product',
    price: Number(product.price) || 0,
    image: product.imageUrl || product.image || '',
    stock: product.stock != null ? Number(product.stock) : undefined,
  }
}

function mergeItem(items, product, qty) {
  const incoming = normalizeProduct(product)
  if (!incoming.id) return items
  const amount = Math.max(1, Number(qty) || 1)
  const found = items.find((i) => i.id === incoming.id)
  if (!found) {
    const capped =
      incoming.stock != null && incoming.stock >= 0
        ? Math.min(amount, Math.max(incoming.stock, 0))
        : amount
    return capped > 0 ? [...items, { ...incoming, qty: capped }] : items
  }
  const max = incoming.stock != null ? incoming.stock : found.stock
  const nextQty = max != null ? Math.min(found.qty + amount, Math.max(max, 0)) : found.qty + amount
  return items.map((i) =>
    i.id === incoming.id ? { ...i, ...incoming, qty: nextQty } : i,
  )
}

export function CartProvider({ children }) {
  const authUser = useSelector((state) => state.auth.user)
  const authUserKey = cartKeyFor(authUser)

  const initialKeyRef = useRef(cartKeyFor(readAuthUser()))
  const [ownerKey, setOwnerKey] = useState(initialKeyRef.current)
  const [items, setItems] = useState(() => loadCart(initialKeyRef.current))
  const [bump, setBump] = useState(0)

  // Refs mirror state synchronously so addToCart right after a login dispatch
  // (before React re-renders) still lands in the correct user's cart.
  const itemsRef = useRef(items)
  const ownerRef = useRef(ownerKey)

  const commit = useCallback((key, nextItems) => {
    ownerRef.current = key
    itemsRef.current = nextItems
    setOwnerKey(key)
    setItems(nextItems)
    try {
      localStorage.setItem(key, JSON.stringify(nextItems))
    } catch {
      // storage full / unavailable — cart still works in memory for the session
    }
  }, [])

  // Resolve the cart for whoever is authenticated *right now* (localStorage is
  // written synchronously by the auth slice, so this is race-free).
  const currentCart = useCallback(() => {
    const key = cartKeyFor(readAuthUser())
    if (key !== ownerRef.current) {
      return { key, items: loadCart(key) }
    }
    return { key, items: itemsRef.current }
  }, [])

  // Switch carts when the signed-in user changes (login / logout / account switch).
  // Signing out swaps to the empty guest cart; the user's cart stays saved under
  // their own key and is restored on their next sign-in.
  useEffect(() => {
    if (authUserKey !== ownerRef.current) {
      commit(authUserKey, loadCart(authUserKey))
    }
  }, [authUserKey, commit])

  const addToCart = useCallback(
    (product, qty = 1) => {
      const current = currentCart()
      const next = mergeItem(current.items, product, qty)
      if (next === current.items) return false
      commit(current.key, next)
      setBump((b) => b + 1)
      return true
    },
    [commit, currentCart],
  )

  const setQty = useCallback(
    (id, qty) => {
      const current = currentCart()
      const next =
        qty < 1
          ? current.items.filter((i) => i.id !== id)
          : current.items.map((i) => {
              if (i.id !== id) return i
              const capped = i.stock != null ? Math.min(qty, i.stock) : qty
              return { ...i, qty: Math.max(1, capped) }
            })
      commit(current.key, next)
    },
    [commit, currentCart],
  )

  const removeFromCart = useCallback(
    (id) => {
      const current = currentCart()
      commit(
        current.key,
        current.items.filter((i) => i.id !== id),
      )
    },
    [commit, currentCart],
  )

  const clearCart = useCallback(() => {
    const current = currentCart()
    commit(current.key, [])
  }, [commit, currentCart])

  const count = items.reduce((sum, i) => sum + i.qty, 0)
  const total = items.reduce((sum, i) => sum + i.qty * i.price, 0)

  return (
    <CartContext.Provider
      value={{ items, count, total, bump, addToCart, setQty, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
