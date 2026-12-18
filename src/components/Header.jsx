import { useState } from 'react'
import Logo from './Logo'

const nav = ['Products', 'News & Events', 'Our Company', 'Contact']

export default function Header({
  activeTab = 'Products',
  onTabChange,
  rfqCount = 0,
  onRfqClick,
}) {
  const [hovered, setHovered] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const highlighted = hovered ?? activeTab

  const handleSelectTab = (tab) => {
    onTabChange?.(tab)
    setMobileOpen(false)
  }

  return (
    <header className="mx-auto w-full max-w-[960px] px-4 md:px-0">
      <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 pt-1 text-[10px] font-semibold">
        <a href="#" className="text-lime">Slow Connection?</a>
        <a href="#">Register</a>
        <a href="#">Sign In</a>
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false)
            onRfqClick?.()
          }}
          className="-mr-0 rounded-b bg-ocean px-4 py-2 text-[11px] transition-[filter] hover:brightness-110"
        >
          RFQ ▤{rfqCount > 0 ? ` (${rfqCount})` : ''}
        </button>
      </div>

      <div className="flex items-center justify-between py-3">
        <Logo onClick={() => handleSelectTab('Products')} />

        {/* Desktop navbar */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-10 text-[12px] font-semibold md:flex"
          onMouseLeave={() => setHovered(null)}
        >
          {nav.map((n) => {
            const isHighlighted = highlighted === n
            return (
              <a
                key={n}
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  handleSelectTab(n)
                }}
                onMouseEnter={() => setHovered(n)}
                onFocus={() => setHovered(n)}
                onBlur={() => setHovered(null)}
                className={`relative px-2 py-2 transition-colors duration-200 ${
                  isHighlighted ? 'text-white' : 'text-white/80 hover:text-white'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] origin-center bg-lime transition-transform duration-200 ${
                    isHighlighted ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
                {n}
              </a>
            )
          })}
          <button type="button" aria-label="Search" className="ml-2">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 5 5" />
            </svg>
          </button>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 md:hidden">
          <button type="button" aria-label="Search" className="p-1.5 text-white/85 hover:text-white">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 5 5" />
            </svg>
          </button>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((open) => !open)}
            className="rounded-md border border-white/15 bg-chip p-2 text-white transition-colors hover:border-lime/60"
          >
            {mobileOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="mb-3 flex flex-col gap-1 rounded-md border border-white/10 bg-chip/95 p-2 text-[12px] font-semibold md:hidden"
        >
          {nav.map((n) => {
            const isActive = activeTab === n
            return (
              <a
                key={n}
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  handleSelectTab(n)
                }}
                className={`flex items-center justify-between rounded px-3 py-2.5 transition-colors ${
                  isActive
                    ? 'border-l-2 border-lime bg-field/80 text-white'
                    : 'border-l-2 border-transparent text-white/80 hover:border-lime hover:bg-field/50 hover:text-white'
                }`}
              >
                <span>{n}</span>
                {isActive && <span className="h-1.5 w-1.5 rounded-full bg-lime" />}
              </a>
            )
          })}
        </nav>
      )}

      <p className="text-right text-[10px] font-semibold">
        Home <span className="mx-1">//</span> {activeTab}
        {activeTab === 'Products' && (
          <>
            {' '}
            <span className="mx-1">//</span> Build a Solution
          </>
        )}
      </p>
    </header>
  )
}
