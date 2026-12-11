import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { CartIcon, LockIcon, ReturnIcon, ShieldIcon, TruckIcon } from './icons'

export default function Footer() {
  const { user } = useSelector((state) => state.auth)

  return (
    <footer className="mt-20 border-t border-sand-200/80 bg-white/70 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent-600 to-cocoa-600 text-white shadow-md shadow-accent-600/25">
                <CartIcon className="h-4.5 w-4.5" />
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-sand-900">
                Mini<span className="text-accent-600">Shop</span>
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-sand-500">
              A clean little catalog of everyday essentials, served live from MongoDB. Browse freely — sign in when
              you&apos;re ready to build your cart.
            </p>
          </div>

          <nav aria-label="Shop">
            <p className="text-sm font-semibold text-sand-900">Shop</p>
            <ul className="mt-3 space-y-2 text-sm text-sand-500">
              <li>
                <Link to="/" className="transition hover:text-accent-700">All products</Link>
              </li>
              <li>
                <Link to="/cart" className="inline-flex items-center gap-1.5 transition hover:text-accent-700">
                  Your cart
                  {!user && <LockIcon className="h-3.5 w-3.5 text-honey-500" />}
                </Link>
              </li>
              {user?.role === 'admin' && (
                <li>
                  <Link to="/manage-products" className="transition hover:text-accent-700">Manage products</Link>
                </li>
              )}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-semibold text-sand-900">Account</p>
            <ul className="mt-3 space-y-2 text-sm text-sand-500">
              {user ? (
                <li className="text-sand-600">
                  Signed in as <span className="font-semibold text-sand-800">{user.name}</span>
                </li>
              ) : (
                <>
                  <li>
                    <Link to="/login" className="transition hover:text-accent-700">Sign in</Link>
                  </li>
                  <li>
                    <Link to="/register" className="transition hover:text-accent-700">Create an account</Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid gap-3 border-t border-sand-200/80 pt-6 sm:grid-cols-3">
          {[
            { icon: TruckIcon, title: 'Free shipping over $75', text: 'Fast, tracked delivery on every order.' },
            { icon: ShieldIcon, title: 'Secure checkout', text: 'Your cart is tied to your account.' },
            { icon: ReturnIcon, title: '30-day returns', text: 'Changed your mind? No hassle.' },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3 rounded-2xl bg-sand-50 px-4 py-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-accent-600 shadow-sm">
                <Icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-sand-800">{title}</span>
                <span className="block text-xs text-sand-500">{text}</span>
              </span>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-sand-400">
          © {new Date().getFullYear()} Mini Shop · Built with React, Redux Toolkit &amp; MongoDB
        </p>
      </div>
    </footer>
  )
}
