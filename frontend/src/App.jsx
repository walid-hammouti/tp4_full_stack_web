import { useEffect } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Register from './pages/Register'
import ManageProducts from './pages/ManageProducts'
import ProtectedRoute from './components/ProtectedRoute'
import { logout } from './features/auth/authSlice'

export default function App() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  // Scroll back to the top whenever the page changes.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  // A 401 from the API means the stored session is no longer valid:
  // clear it and send the visitor to sign in again (keeping their place).
  useEffect(() => {
    const handleUnauthorized = () => {
      dispatch(logout())
      if (window.location.pathname !== '/login') {
        navigate('/login', {
          replace: true,
          state: {
            from: window.location.pathname,
            reason: 'session-expired',
            message: 'Your session expired. Please sign in again to continue.',
          },
        })
      }
    }
    window.addEventListener('auth:unauthorized', handleUnauthorized)
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized)
  }, [dispatch, navigate])

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/manage-products"
            element={
              <ProtectedRoute adminOnly>
                <ManageProducts />
              </ProtectedRoute>
            }
          />
          <Route
            path="*"
            element={
              <div className="animate-fade-up py-20 text-center">
                <p className="font-display text-6xl font-extrabold text-sand-200">404</p>
                <h1 className="mt-3 font-display text-xl font-bold text-sand-900">Page not found</h1>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="mt-5 rounded-full bg-accent-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-accent-600/25 transition hover:bg-accent-500"
                >
                  Back to the shop
                </button>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
