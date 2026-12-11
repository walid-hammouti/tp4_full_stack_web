import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { clearAuthError, register } from '../features/auth/authSlice'
import AuthShell from '../components/AuthShell'
import {
  AlertIcon,
  CartIcon,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  ShieldIcon,
  SparklesIcon,
} from '../components/icons'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { loading, error, token } = useSelector((state) => state.auth)

  useEffect(() => {
    dispatch(clearAuthError())
  }, [dispatch])

  useEffect(() => {
    if (token) navigate(location.state?.from || '/', { replace: true })
  }, [token, location.state?.from, navigate])

  const submit = async (event) => {
    event.preventDefault()
    const result = await dispatch(register(form))
    if (register.fulfilled.match(result)) {
      // Carry the original destination (and any pending cart item) to /login,
      // so signing in right after registering still resumes where they left off.
      navigate('/login', {
        replace: true,
        state: {
          from: location.state?.from,
          reason: location.state?.reason,
          productName: location.state?.productName,
          justRegistered: true,
        },
      })
    }
  }

  const inputClass =
    'mt-2 w-full rounded-2xl border border-sand-300 bg-sand-50 px-4 py-3 text-[15px] text-sand-900 placeholder:text-sand-400 transition outline-none focus:border-accent-400 focus:bg-white focus:ring-4 focus:ring-accent-100'

  const needsSignInForCart = location.state?.reason === 'add-to-cart'

  return (
    <AuthShell
      eyebrow="Join Mini Shop"
      title="Your cart, but for every device."
      subtitle="Create a free account to add items to your cart, check out securely, and pick up right where you left off."
      bullets={[
        { icon: CartIcon, text: 'Add to cart from anywhere — it stays saved to your account.' },
        { icon: ShieldIcon, text: 'One secure account for checkout and orders.' },
      ]}
    >
      <p className="text-xs font-bold tracking-[0.18em] text-accent-600 uppercase">Get started</p>
      <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-sand-900">Create account</h2>
      <p className="mt-2 text-sm text-sand-500">Free forever. Takes about ten seconds.</p>

      {needsSignInForCart && (
        <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-honey-50 px-4 py-3 text-sm leading-snug text-honey-900 ring-1 ring-honey-200/80" role="status">
          <LockIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-honey-500" />
          <p>
            {location.state?.productName
              ? `Almost there — create your account and “${location.state.productName}” will be added to your cart after you sign in.`
              : "Almost there — create your account, sign in, and we'll add that item to your cart."}
          </p>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-5 flex items-start gap-2.5 rounded-2xl bg-brick-50 px-4 py-3 text-sm text-brick-700 ring-1 ring-brick-200/70">
          <AlertIcon className="mt-0.5 h-4.5 w-4.5 shrink-0" />
          {error}
        </p>
      )}

      <form onSubmit={submit}>
        <label className="mt-6 block text-sm font-semibold text-sand-700" htmlFor="register-name">
          Name
          <input
            id="register-name"
            required
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className={inputClass}
          />
        </label>

        <label className="mt-4 block text-sm font-semibold text-sand-700" htmlFor="register-email">
          Email
          <input
            id="register-email"
            required
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className={inputClass}
          />
        </label>

        <label className="mt-4 block text-sm font-semibold text-sand-700" htmlFor="register-password">
          Password
          <span className="relative block">
            <input
              id="register-password"
              required
              minLength={6}
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="6+ characters"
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
          <span className="mt-1.5 block text-xs font-normal text-sand-400">Use at least 6 characters.</span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-accent-600 to-cocoa-600 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent-600/25 transition hover:brightness-110 active:scale-[0.99] disabled:cursor-wait disabled:opacity-60"
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" aria-hidden="true" />
              Creating your account…
            </>
          ) : (
            <>
              <SparklesIcon className="h-4.5 w-4.5" />
              Create account
            </>
          )}
        </button>
      </form>

      <p className="mt-7 text-center text-sm text-sand-500">
        Already registered?{' '}
        <Link
          className="font-semibold text-accent-600 underline-offset-2 transition hover:text-accent-500 hover:underline"
          to="/login"
          state={{ from: location.state?.from, reason: location.state?.reason, productName: location.state?.productName }}
        >
          Sign in
        </Link>
      </p>
    </AuthShell>
  )
}
