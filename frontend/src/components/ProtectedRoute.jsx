import { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { token, user } = useSelector((state) => state.auth)
  const location = useLocation()
  const [redirectReady, setRedirectReady] = useState(false)

  // When the token disappears (sign-out, expired session), give any
  // in-flight navigation a brief chance to commit first — e.g. signing
  // out navigates to "/" and shouldn't be raced to /login. If we're
  // still on this protected route shortly after, redirect to /login.
  useEffect(() => {
    if (token) {
      setRedirectReady(false)
      return undefined
    }
    const timer = setTimeout(() => setRedirectReady(true), 150)
    return () => clearTimeout(timer)
  }, [token, location.pathname])

  if (!token) {
    if (!redirectReady) return null
    const reason = location.pathname === '/cart' ? 'cart' : 'protected'
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location.pathname,
          reason,
          message:
            reason === 'cart'
              ? 'Sign in to view your cart and check out.'
              : 'Please sign in to continue.',
        }}
      />
    )
  }
  if (adminOnly && user?.role !== 'admin') return <Navigate to="/" replace />
  return children
}
