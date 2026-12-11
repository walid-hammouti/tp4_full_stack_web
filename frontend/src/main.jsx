import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { CartProvider } from './context/CartContext'
import { ToastProvider } from './context/ToastContext'
import { AuthPromptProvider } from './context/AuthPromptContext'
import { store } from './app/store'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <ToastProvider>
          <AuthPromptProvider>
            <CartProvider>
              <App />
            </CartProvider>
          </AuthPromptProvider>
        </ToastProvider>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
