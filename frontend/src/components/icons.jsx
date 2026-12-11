// Small inline SVG icon set (24x24, stroke-based) — no extra dependency needed.
function Base({ children, className = 'h-5 w-5', filled = false }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

export const CartIcon = (p) => (
  <Base {...p}>
    <path d="M4.5 8h15l-1.2 11a1.8 1.8 0 0 1-1.8 1.6H7.5A1.8 1.8 0 0 1 5.7 19L4.5 8Z" />
    <path d="M8.5 11V6.5a3.5 3.5 0 0 1 7 0V11" />
  </Base>
)

export const BagIcon = CartIcon

export const LockIcon = (p) => (
  <Base {...p}>
    <rect x="5" y="10.5" width="14" height="9.5" rx="2.2" />
    <path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7" />
    <circle cx="12" cy="15.2" r="1.3" fill="currentColor" stroke="none" />
  </Base>
)

export const UserIcon = (p) => (
  <Base {...p}>
    <circle cx="12" cy="8" r="3.6" />
    <path d="M4.8 19.5c1.4-3.6 4.1-5.4 7.2-5.4s5.8 1.8 7.2 5.4" />
  </Base>
)

export const SearchIcon = (p) => (
  <Base {...p}>
    <circle cx="10.8" cy="10.8" r="6.3" />
    <path d="m15.6 15.6 4.9 4.9" />
  </Base>
)

export const XIcon = (p) => (
  <Base {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Base>
)

export const PlusIcon = (p) => (
  <Base {...p}>
    <path d="M12 5v14M5 12h14" />
  </Base>
)

export const MinusIcon = (p) => (
  <Base {...p}>
    <path d="M5 12h14" />
  </Base>
)

export const TrashIcon = (p) => (
  <Base {...p}>
    <path d="M4.5 6h15" />
    <path d="M9.5 6V4.8A1.3 1.3 0 0 1 10.8 3.5h2.4a1.3 1.3 0 0 1 1.3 1.3V6" />
    <path d="M6.5 6l.9 13.2A1.8 1.8 0 0 0 9.2 20.8h5.6a1.8 1.8 0 0 0 1.8-1.6L17.5 6" />
    <path d="M10 10.5v6M14 10.5v6" />
  </Base>
)

export const CheckIcon = (p) => (
  <Base {...p}>
    <path d="m4.8 12.6 4.9 4.9L19.2 6.8" />
  </Base>
)

export const ArrowRightIcon = (p) => (
  <Base {...p}>
    <path d="M4.5 12h15" />
    <path d="m13.5 6 6 6-6 6" />
  </Base>
)

export const ArrowLeftIcon = (p) => (
  <Base {...p}>
    <path d="M19.5 12h-15" />
    <path d="m10.5 6-6 6 6 6" />
  </Base>
)

export const ChevronDownIcon = (p) => (
  <Base {...p}>
    <path d="m6 9.5 6 6 6-6" />
  </Base>
)

export const EyeIcon = (p) => (
  <Base {...p}>
    <path d="M2.8 12S6 5.5 12 5.5 21.2 12 21.2 12 18 18.5 12 18.5 2.8 12 2.8 12Z" />
    <circle cx="12" cy="12" r="3" />
  </Base>
)

export const EyeOffIcon = (p) => (
  <Base {...p}>
    <path d="M4 4.5 20 19.5" />
    <path d="M9.9 5.9A9.6 9.6 0 0 1 12 5.5c6 0 9.2 6.5 9.2 6.5a15.8 15.8 0 0 1-2.3 3.2M6.6 6.9A16.4 16.4 0 0 0 2.8 12S6 18.5 12 18.5c1 0 2-.2 2.9-.5" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
  </Base>
)

export const ShieldIcon = (p) => (
  <Base {...p}>
    <path d="M12 3.2 5 5.6v5.6c0 4.6 3 7.8 7 9.6 4-1.8 7-5 7-9.6V5.6L12 3.2Z" />
    <path d="m9 11.8 2.2 2.2 4-4.2" />
  </Base>
)

export const TruckIcon = (p) => (
  <Base {...p}>
    <path d="M3 7.2A1.2 1.2 0 0 1 4.2 6h9.1a1.2 1.2 0 0 1 1.2 1.2v8.3H3V7.2Z" />
    <path d="M14.5 10h3.4L21 13.4v2.1h-6.5" />
    <circle cx="7" cy="17.8" r="1.9" />
    <circle cx="17" cy="17.8" r="1.9" />
    <path d="M8.9 17.8h6.2" />
  </Base>
)

export const ReturnIcon = (p) => (
  <Base {...p}>
    <path d="M9 5.5 4.5 10 9 14.5" />
    <path d="M4.8 10H14a5.5 5.5 0 0 1 0 11h-3" />
  </Base>
)

export const LogoutIcon = (p) => (
  <Base {...p}>
    <path d="M14 4h4.2A1.8 1.8 0 0 1 20 5.8v12.4A1.8 1.8 0 0 1 18.2 20H14" />
    <path d="M10 16.5 14.5 12 10 7.5" />
    <path d="M14.5 12H3.5" />
  </Base>
)

export const PackageIcon = (p) => (
  <Base {...p}>
    <path d="M12 3 4.5 6.8v10.4L12 21l7.5-3.8V6.8L12 3Z" />
    <path d="M4.8 7 12 10.7 19.2 7" />
    <path d="M12 10.7V20.8" />
    <path d="m8 5 7.6 3.2" />
  </Base>
)

export const TagIcon = (p) => (
  <Base {...p}>
    <path d="M3.8 3.8h7.4l9 9a1.8 1.8 0 0 1 0 2.5l-4.9 4.9a1.8 1.8 0 0 1-2.5 0l-9-9V3.8Z" />
    <circle cx="8" cy="8" r="1.4" fill="currentColor" stroke="none" />
  </Base>
)

export const SparklesIcon = (p) => (
  <Base {...p}>
    <path d="M12 4.5c.8 3.8 2.3 5.4 6 6.3-3.7.9-5.2 2.5-6 6.3-.8-3.8-2.3-5.4-6-6.3 3.7-.9 5.2-2.5 6-6.3Z" />
    <path d="M18.6 15.2c.4 1.9 1.1 2.7 3 3.1-1.9.5-2.6 1.3-3 3.2-.4-1.9-1.1-2.7-3-3.2 1.9-.4 2.6-1.2 3-3.1Z" />
  </Base>
)

export const AlertIcon = (p) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="8.6" />
    <path d="M12 8v5" />
    <circle cx="12" cy="16.2" r="0.9" fill="currentColor" stroke="none" />
  </Base>
)

export const GridIcon = (p) => (
  <Base {...p}>
    <rect x="4" y="4" width="7" height="7" rx="1.6" />
    <rect x="13" y="4" width="7" height="7" rx="1.6" />
    <rect x="4" y="13" width="7" height="7" rx="1.6" />
    <rect x="13" y="13" width="7" height="7" rx="1.6" />
  </Base>
)

export const ImageIcon = (p) => (
  <Base {...p}>
    <rect x="3.5" y="5" width="17" height="14" rx="2" />
    <circle cx="9" cy="10" r="1.8" />
    <path d="m4.5 17.5 5-4.5 3.5 3 2.5-2 4 3.5" />
  </Base>
)
