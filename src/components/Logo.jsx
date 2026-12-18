export default function Logo({ onClick }) {
  return (
    <a
      href="/"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault()
          onClick()
        }
      }}
      className="flex items-center gap-2"
      aria-label="UTKPL home"
    >
      <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
        <circle cx="21" cy="21" r="18" stroke="#7ab648" strokeWidth="3" />
        <circle cx="21" cy="21" r="11" stroke="#0b5e86" strokeWidth="3" />
        <circle cx="21" cy="21" r="4" fill="#7ab648" />
      </svg>
      <span className="text-[34px] font-light tracking-[0.12em] leading-none">UTKPL</span>
    </a>
  )
}
