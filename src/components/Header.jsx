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
  const highlighted = hovered ?? activeTab

  return (
    <header className="mx-auto w-full max-w-[960px] px-4 md:px-0">
      <div className="flex items-center justify-end gap-4 pt-1 text-[10px] font-semibold">
        <a href="#" className="text-lime">Slow Connection?</a>
        <a href="#">Register</a>
        <a href="#">Sign In</a>
        <button
          type="button"
          onClick={onRfqClick}
          className="-mr-0 rounded-b bg-ocean px-4 py-2 text-[11px] transition-[filter] hover:brightness-110"
        >
          RFQ ▤{rfqCount > 0 ? ` (${rfqCount})` : ''}
        </button>
      </div>

      <div className="flex items-center justify-between py-3">
        <Logo onClick={() => onTabChange?.('Products')} />
        <nav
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
                  onTabChange?.(n)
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
          <button aria-label="Search" className="ml-2">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 5 5" />
            </svg>
          </button>
        </nav>
      </div>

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
