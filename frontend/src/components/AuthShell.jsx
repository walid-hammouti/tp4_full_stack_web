import { Link } from 'react-router-dom'
import { CartIcon, ShieldIcon, SparklesIcon, TruckIcon } from './icons'

/**
 * Shared split-screen layout for the Login / Register pages.
 * `eyebrow`, `title`, `subtitle`, `bullets` describe the decorative panel;
 * children render the actual form.
 */
export default function AuthShell({ eyebrow, title, subtitle, bullets, children }) {
  return (
    <div className="animate-fade-up mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] border border-sand-200/90 bg-white shadow-2xl shadow-accent-600/10 md:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-gradient-to-br from-accent-700 via-cocoa-700 to-clay-700 p-10 text-white md:block">
        <div className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-white/15 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-clay-400/25 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] [background-size:24px_24px]" aria-hidden="true" />

        <div className="relative flex h-full flex-col">
          <Link to="/" className="inline-flex w-fit items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/15 ring-1 ring-white/25 backdrop-blur">
              <CartIcon className="h-4.5 w-4.5" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">
              Mini<span className="text-accent-200">Shop</span>
            </span>
          </Link>

          <p className="mt-12 text-xs font-bold tracking-[0.22em] text-accent-200 uppercase">{eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl leading-[1.12] font-extrabold tracking-tight">{title}</h1>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-accent-100/90">{subtitle}</p>

          <ul className="mt-auto space-y-3 pt-12">
            {bullets.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm backdrop-blur">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/15">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="p-6 sm:p-10">{children}</div>
    </div>
  )
}

export { ShieldIcon, SparklesIcon, TruckIcon }
