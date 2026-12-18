import Logo from './Logo'

const nav = ['Products', 'News & Events', 'Our Company', 'Contact']

export default function Header({ rfqCount = 0, onRfqClick }) {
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
        <Logo />
        <nav className="hidden items-center gap-10 text-[12px] font-semibold md:flex">
          {nav.map((n, i) => (
            <a key={n} href="#" className={`py-2 ${i === 0 ? 'border-t-2 border-lime px-2' : ''}`}>{n}</a>
          ))}
          <button aria-label="Search" className="ml-2">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 5 5" />
            </svg>
          </button>
        </nav>
      </div>

      <p className="text-right text-[10px] font-semibold">
        Home <span className="mx-1">//</span> Products <span className="mx-1">//</span> Build a Solution
      </p>
    </header>
  )
}
