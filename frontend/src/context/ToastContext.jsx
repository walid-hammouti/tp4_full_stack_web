import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { AlertIcon, CheckIcon, LockIcon, XIcon } from '../components/icons'

const ToastContext = createContext(null)

let nextId = 1

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const timers = useRef(new Map())

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
    const timer = timers.current.get(id)
    if (timer) {
      clearTimeout(timer)
      timers.current.delete(id)
    }
  }, [])

  const push = useCallback(
    ({ type = 'success', title, message, action }) => {
      const id = nextId++
      const toast = { id, type, title, message, action }
      setToasts((prev) => [...prev.slice(-3), toast])
      timers.current.set(id, setTimeout(() => dismiss(id), 4200))
      return id
    },
    [dismiss],
  )

  const toast = {
    success: (title, message, action) => push({ type: 'success', title, message, action }),
    error: (title, message, action) => push({ type: 'error', title, message, action }),
    info: (title, message, action) => push({ type: 'info', title, message, action }),
    lock: (title, message, action) => push({ type: 'lock', title, message, action }),
    dismiss,
  }

  return (
    <ToastContext.Provider value={{ toast, toasts, dismiss }}>
      {children}
      <div className="pointer-events-none fixed right-4 bottom-4 z-[90] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2.5 sm:right-6 sm:bottom-6" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="animate-toast-in pointer-events-auto relative overflow-hidden rounded-2xl border border-white/10 bg-sand-900/95 text-white shadow-2xl shadow-sand-900/30 backdrop-blur"
          >
            <div className="flex items-start gap-3 p-4 pr-10">
              <span
                className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full ${
                  t.type === 'error'
                    ? 'bg-brick-500/20 text-brick-300'
                    : t.type === 'lock'
                      ? 'bg-honey-400/20 text-honey-300'
                      : t.type === 'info'
                        ? 'bg-accent-400/20 text-accent-300'
                        : 'bg-olive-400/20 text-olive-300'
                }`}
              >
                {t.type === 'error' ? (
                  <AlertIcon className="h-4.5 w-4.5" />
                ) : t.type === 'lock' ? (
                  <LockIcon className="h-4.5 w-4.5" />
                ) : (
                  <CheckIcon className="h-4.5 w-4.5" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{t.title}</p>
                {t.message && <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-sand-300">{t.message}</p>}
                {t.action && (
                  <button
                    type="button"
                    onClick={() => {
                      t.action.onClick?.()
                      dismiss(t.id)
                    }}
                    className="mt-2 text-[13px] font-semibold text-accent-300 underline-offset-2 transition hover:text-white hover:underline"
                  >
                    {t.action.label}
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                aria-label="Dismiss notification"
                className="absolute top-2.5 right-2.5 rounded-lg p-1 text-sand-400 transition hover:bg-white/10 hover:text-white"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </div>
            <span className="toast-progress block h-0.5 bg-gradient-to-r from-accent-400 to-cocoa-400" />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx.toast
}
