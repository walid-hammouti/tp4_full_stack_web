import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { clearAuthError, login, oauthLogin } from '../features/auth/authSlice'
import { useAddToCart } from '../hooks/useAddToCart'
import { peekPendingCartItem } from '../lib/pendingCart'
import GoogleSignIn from '../components/GoogleSignIn'
import AuthShell from '../components/AuthShell'
import { AlertIcon, CartIcon, EyeIcon, EyeOffIcon, LockIcon, ShieldIcon, SparklesIcon } from '../components/icons'

function NoticeBanner({ state }) {
  const pending = peekPendingCartItem()
  const reason = state?.reason

  let content = null
  if (reason === 'add-to-cart') {
    content =
      state?.productName || pending?.product?.name
        ? `Sign in to add “${state?.productName || pending.product.name}” to your cart — we'll add it automatically.`
        : "Sign in to add that item to your cart — we'll add it automatically."
  } else if (reason === 'cart') {
    content = state?.message || 'Sign in to view your cart and check out.'
  } else if (reason === 'session-expired') {
    content = state?.message || 'Your session expired. Please sign in again to continue.'
  } else if (state?.justRegistered) {
    content = 'Account created successfully — sign in to continue.'
  } else if (reason === 'protected' && state?.message) {
    content = state.message
  }

  if (!content) return null
  const isSuccess = Boolean(state?.justRegistered)
  return (
    <div
      role="status"
      className={`mt-5 flex items-start gap-2.5 rounded-2xl px-4 py-3 text-sm leading-snug ${
        isSuccess
          ? 'bg-olive-50 text-olive-800 ring-1 ring-olive-200/70'
          : 'bg-honey-50 text-honey-900 ring-1 ring-honey-200/80'
      }`}
    >
      {isSuccess ? (
        <SparklesIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-olive-600" />
      ) : (
        <LockIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-honey-500" />
      )}
      <p>{content}</p>
    </div>
  )
}

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { loading, error, token } = useSelector((state) => state.auth)
  const { resumePendingCartItem } = useAddToCart()

  const destination = location.state?.from || '/'

  useEffect(() => {
    dispatch(clearAuthError())
  }, [dispatch])

  // Already signed in? Skip the form entirely.
  useEffect(() => {
    if (token) navigate(destination, { replace: true })
  }, [token, destination, navigate])

  const finishSignIn = useCallback(
    (result, thunk) => {
      if (thunk.fulfilled.match(result)) {
        // If a guest tried to add something to the cart, add it now.
        resumePendingCartItem()
        navigate(destination, { replace: true })
        return true
      }
      return false
    },
    [destination, navigate, resumePendingCartItem],
  )

  const submit = async (event) => {
    event.preventDefault()
    const result = await dispatch(login({ email, password }))
    finishSignIn(result, login)
  }

  const google = useCallback(
    async (credential) => {
      const result = await dispatch(oauthLogin(credential))
      finishSignIn(result, oauthLogin)
    },
    [dispatch, finishSignIn],
  )

  const inputClass =
    'mt-2 w-full rounded-2xl border border-sand-300 bg-sand-50 px-4 py-3 text-[15px] text-sand-900 placeholder:text-sand-400 transition outline-none focus:border-accent-400 focus:bg-white focus:ring-4 focus:ring-accent-100'

  return (
    <AuthShell
      eyebrow="Mini Shop"
      title="Welcome back to a smarter cart."
      subtitle="Browse the catalog, keep your cart in sync on your account, and check out in seconds."
      bullets={[
        { icon: CartIcon, text: 'Your cart is saved to your account, on every device.' },
        { icon: ShieldIcon, text: 'Secure JWT sessions protect your account.' },
      ]}
    >
      <p className="text-xs font-bold tracking-[0.18em] text-accent-600 uppercase">Account access</p>
      <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-sand-900">Sign in</h2>
      <p className="mt-2 text-sm text-sand-500">Use your email and password, or continue with Google.</p>

      <NoticeBanner state={location.state} />

      {error && (
        <p role="alert" className="mt-5 flex items-start gap-2.5 rounded-2xl bg-brick-50 px-4 py-3 text-sm text-brick-700 ring-1 ring-brick-200/70">
          <AlertIcon className="mt-0.5 h-4.5 w-4.5 shrink-0" />
          {error}
        </p>
      )}

      <form onSubmit={submit} noValidate={false}>
        <label className="mt-6 block text-sm font-semibold text-sand-700" htmlFor="login-email">
          Email
          <input
            id="login-email"
            required
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </label>

        <label className="mt-4 block text-sm font-semibold text-sand-700" htmlFor="login-password">
          Password
          <span className="relative block">
            <input
              id="login-password"
              required
              minLength={6}
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
              className={`${inputClass} pr-12`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full p-2 text-sand-400 transition hover:bg-sand-100 hover:text-sand-700"
            >
              {showPassword ? <EyeOffIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
            </button>
          </span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-accent-600 to-cocoa-600 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent-600/25 transition hover:brightness-110 active:scale-[0.99] disabled:cursor-wait disabled:opacity-60"
        >
          {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" aria-hidden="true" />}
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs font-medium tracking-wide text-sand-400">
        <span className="h-px flex-1 bg-sand-200" />
        OR CONTINUE WITH
        <span className="h-px flex-1 bg-sand-200" />
      </div>

      <GoogleSignIn onCredential={google} disabled={loading} />

      <p className="mt-7 text-center text-sm text-sand-500">
        New here?{' '}
        <Link
          className="font-semibold text-accent-600 underline-offset-2 transition hover:text-accent-500 hover:underline"
          to="/register"
          state={{ from: location.state?.from, reason: location.state?.reason, productName: location.state?.productName }}
        >
          Create an account
        </Link>
      </p>
    </AuthShell>
  )
}
