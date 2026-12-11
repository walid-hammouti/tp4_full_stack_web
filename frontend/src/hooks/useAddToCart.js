import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useCart } from '../context/CartContext'
import { useAuthPrompt } from '../context/AuthPromptContext'
import { useToast } from '../context/ToastContext'
import { consumePendingCartItem } from '../lib/pendingCart'

/**
 * The single guarded entry-point for adding to the cart.
 *
 * - Signed-in user  -> item is added, success toast with a "View cart" action.
 * - Guest           -> nothing is added; a sign-in prompt explains why, the
 *                      product is remembered, and `resumePendingCartItem()`
 *                      adds it automatically after authentication.
 * - Out of stock    -> error toast, nothing happens.
 */
export function useAddToCart() {
  const { addToCart } = useCart()
  const { token, user } = useSelector((state) => state.auth)
  const promptSignIn = useAuthPrompt()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const isAuthenticated = Boolean(token && user)

  const addToCartGuarded = useCallback(
    (product, qty = 1) => {
      if (!product?._id) return false

      if (product.stock != null && Number(product.stock) < 1) {
        toast.error('Out of stock', `“${product.name}” is currently unavailable.`)
        return false
      }

      if (!isAuthenticated) {
        promptSignIn(product, qty, location.pathname)
        return false
      }

      const added = addToCart(product, qty)
      if (added) {
        toast.success('Added to cart', product.name, {
          label: 'View cart',
          onClick: () => navigate('/cart'),
        })
      }
      return added
    },
    [addToCart, isAuthenticated, location.pathname, navigate, promptSignIn, toast],
  )

  /** Call after a successful login/OAuth. Adds the remembered guest item, if any. */
  const resumePendingCartItem = useCallback(() => {
    const pending = consumePendingCartItem()
    if (!pending?.product?._id) return false
    const added = addToCart(pending.product, pending.qty)
    if (added) {
      toast.success('Added to your cart', pending.product.name, {
        label: 'View cart',
        onClick: () => navigate('/cart'),
      })
    }
    return added
  }, [addToCart, navigate, toast])

  return { addToCartGuarded, resumePendingCartItem, isAuthenticated }
}
