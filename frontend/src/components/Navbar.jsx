import { useEffect, useRef } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { logout } from '../features/auth/authSlice'
import { initials } from '../lib/format'
import { CartIcon, GridIcon, LockIcon, LogoutIcon, SparklesIcon, TruckIcon } from './icons'

export default function Navbar() {
  const { count, bump } = useCart()
  const { user } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()
  const pendingSignOut = useRef(false)
  const pendingSignOutTimer = useRef(null)
  const prevUserRef = useRef(user)

  const finishSignOut = () => {
    pendingSignOut.current = false
    if (pendingSignOutTimer.current) {
      clearTimeout(pendingSignOutTimer.current)
      pendingSignOutTimer.current = null
    }
    dispatch(logout())
    toast.info('Signed out', 'See you soon — your cart is saved for your next visit.')
  }

  // Leave any protected page BEFORE clearing the token — otherwise
  // ProtectedRoute races us to /login when the token disappears mid-route.
  // ProtectedRoute also defers its redirect briefly, giving this navigation
  // time to commit; the effect below signs out once we've landed on "/".
  const signOut = () => {
    if (location.pathname === '/') {
      finishSignOut()
      return
    }
    pendingSignOut.current = true
    navigate('/', { replace: true })
    // Safety net: never leave a stale pending sign-out behind.
    pendingSignOutTimer.current = setTimeout(() => {
      if (pendingSignOut.current) finishSignOut()
    }, 1000)
  }

  // A fresh sign-in always cancels any stale pending sign-out.
  useEffect(() => {
    if (!prevUserRef.current && user) {
      pendingSignOut.current = false
      if (pendingSignOutTimer.current) {
        clearTimeout(pendingSignOutTimer.current)
        pendingSignOutTimer.current = null
      }
    }
    prevUserRef.current = user
  }, [user])

  useEffect(() => {
    if (pendingSignOut.current && location.pathname === '/') finishSignOut()
  }, [location.pathname])

  const navLinkClass = ({ isActive }) =>
    `rounded-full px-3 py-1.5 text-sm font-medium transition ${
      isActive
        ? 'bg-accent-50 text-accent-700'
        : 'text-sand-600 hover:bg-sand-100 hover:text-sand-900'
    }`

  return (
    <>
      <div className="bg-gradient-to-r from-accent-700 via-cocoa-700 to-clay-700 text-white">
        <p className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-xs font-medium sm:text-[13px]">
          <TruckIcon className="h-4 w-4 shrink-0" />
          <span>
            Free shipping on orders over $75
            <span className="hidden sm:inline"> · 30-day hassle-free returns</span>
          </span>
        </p>
      </div>

      <header className="sticky top-0 z-40 border-b border-sand-200/70 bg-white/80 shadow-[0_8px_30px_-18px_rgb(181_101_59/0.45)] backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6" aria-label="Main">
          <Link to="/" className="group flex shrink-0 items-center gap-2.5" aria-label="Mini Shop home">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-accent-600 via-cocoa-600 to-clay-600 text-white shadow-lg shadow-accent-600/30 transition group-hover:scale-105 group-hover:shadow-accent-600/40">
              <CartIcon className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-[17px] font-bold tracking-tight text-sand-900">
                Mini<span className="text-accent-600">Shop</span>
              </span>
              <span className="hidden text-[11px] font-medium tracking-wide text-sand-400 uppercase sm:block">
                Everyday essentials
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            <NavLink to="/" end className={navLinkClass}>
              Shop
            </NavLink>
            {user?.role === 'admin' && (
              <NavLink to="/manage-products" className={navLinkClass}>
                <span className="inline-flex items-center gap-1.5">
                  <GridIcon className="h-4 w-4" />
                  Manage products
                </span>
              </NavLink>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {user ? (
              <div className="flex items-center gap-2.5">
                <span className="hidden items-center gap-2.5 lg:flex">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-accent-500 to-cocoa-500 text-xs font-bold text-white ring-2 ring-accent-100">
                    {initials(user.name)}
                  </span>
                  <span className="leading-tight">
                    <span className="block max-w-36 truncate text-sm font-semibold text-sand-800">{user.name}</span>
                    <span className="block text-[11px] font-medium tracking-wide text-sand-400 capitalize">
                      {user.role === 'admin' ? 'Administrator' : 'Customer'}
                    </span>
                  </span>
                </span>
                <button
                  type="button"
                  onClick={signOut}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-sand-500 transition hover:bg-brick-50 hover:text-brick-600"
                >
                  <LogoutIcon className="h-4 w-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              <div className="hidden items-center gap-1 sm:flex">
                <Link
                  to="/login"
                  className="rounded-full px-3 py-2 text-sm font-semibold text-sand-700 transition hover:bg-sand-100 hover:text-accent-700"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1.5 rounded-full bg-sand-900 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-sand-900/15 transition hover:bg-accent-700"
                >
                  <SparklesIcon className="h-4 w-4" />
                  Create account
                </Link>
              </div>
            )}

            <Link
              to="/cart"
              aria-label={user ? `Cart, ${count} item${count === 1 ? '' : 's'}` : 'Cart — sign in required'}
              className="relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-600 to-cocoa-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-md shadow-accent-600/25 transition hover:shadow-lg hover:shadow-accent-600/35 hover:brightness-110 sm:px-4"
            >
              <span key={bump} className={bump ? 'animate-cart-pop inline-flex' : 'inline-flex'}>
                <CartIcon className="h-5 w-5" />
              </span>
              <span className="hidden sm:inline">Cart</span>
              {!user ? (
                <LockIcon className="hidden h-3.5 w-3.5 opacity-80 sm:inline" />
              ) : null}
              {count > 0 && (
                <span
                  key={`badge-${bump}`}
                  className="animate-pop-in absolute -top-1.5 -right-1.5 grid h-5.5 min-w-5.5 place-items-center rounded-full bg-clay-500 px-1 text-[11px] font-bold text-white ring-2 ring-white"
                >
                  {count}
                </span>
              )}
            </Link>
          </div>
        </nav>

        {/* Mobile auth links */}
        {!user && (
          <div className="flex items-center justify-center gap-2 border-t border-sand-100 px-4 py-2 sm:hidden">
            <Link to="/login" className="text-sm font-semibold text-accent-700">
              Sign in
            </Link>
            <span className="text-sand-300">·</span>
            <Link to="/register" className="text-sm font-semibold text-accent-700">
              Create account
            </Link>
          </div>
        )}
      </header>
    </>
  )
}
