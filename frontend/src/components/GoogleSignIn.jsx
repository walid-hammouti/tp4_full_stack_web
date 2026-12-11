import { useEffect, useRef, useState } from 'react'

const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID

export default function GoogleSignIn({ onCredential, disabled }) {
  const button = useRef(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!clientId || !button.current) return undefined
    const script = document.createElement('script')
    script.src = 'https://accounts.google.com/gsi/client'
    script.async = true
    script.onload = () => {
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (response) => onCredential(response.credential),
      })
      window.google.accounts.id.renderButton(button.current, {
        type: 'standard', theme: 'outline', size: 'large', text: 'continue_with', width: 320,
      })
    }
    script.onerror = () => setError('Google sign-in could not load. Check your connection and try again.')
    document.head.appendChild(script)
    return () => script.remove()
  }, [onCredential])

  return <div className={disabled ? 'pointer-events-none opacity-60' : ''}><div ref={button} className="flex justify-center" />{error && <p className="mt-2 text-center text-xs text-brick-600">{error}</p>}</div>
}
