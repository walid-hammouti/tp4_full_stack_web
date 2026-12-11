// Remembers "the item a guest tried to add" so it can be added automatically
// right after they sign in / register + sign in.
const KEY = 'pendingCartItem'
const MAX_AGE_MS = 30 * 60 * 1000 // 30 minutes

export function savePendingCartItem(product, qty = 1, from = '/') {
  if (!product?._id) return
  try {
    sessionStorage.setItem(
      KEY,
      JSON.stringify({
        product: {
          _id: product._id,
          name: product.name,
          price: product.price,
          imageUrl: product.imageUrl || '',
          stock: product.stock ?? 0,
          category: product.category || '',
        },
        qty: Math.max(1, Number(qty) || 1),
        from,
        savedAt: Date.now(),
      }),
    )
  } catch {
    // sessionStorage unavailable (private mode etc.) — pending resume is best-effort.
  }
}

export function peekPendingCartItem() {
  try {
    const raw = sessionStorage.getItem(KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed?.product?._id) return null
    if (Date.now() - (parsed.savedAt || 0) > MAX_AGE_MS) {
      sessionStorage.removeItem(KEY)
      return null
    }
    return parsed
  } catch {
    return null
  }
}

export function consumePendingCartItem() {
  const pending = peekPendingCartItem()
  try {
    sessionStorage.removeItem(KEY)
  } catch {
    // ignore
  }
  return pending
}

export function clearPendingCartItem() {
  try {
    sessionStorage.removeItem(KEY)
  } catch {
    // ignore
  }
}
