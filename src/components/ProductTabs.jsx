import { categories } from '../data/fields'

export default function ProductTabs({ active, counts = {}, onChange }) {
  return (
    <section>
      <h2 className="mb-4 text-[12px] font-semibold">Products</h2>
      <div className="flex max-w-[470px] flex-wrap gap-x-[2px] gap-y-[6px]">
        {categories.map((c) => {
          const count = counts[c] || 0
          return (
            <button
              key={c}
              type="button"
              onClick={() => onChange(c)}
              className={`rounded-full px-[11px] py-[9px] text-[11px] font-semibold transition-colors
                ${active === c ? 'bg-chipOn' : 'bg-chip hover:bg-field'}`}
            >
              {c}
              {count > 0 && (
                <span className="ml-1.5 rounded-full bg-lime/25 px-1.5 py-0.5 text-[9.5px] text-lime">
                  {count}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </section>
  )
}
