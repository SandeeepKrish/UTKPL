import { fields } from '../data/fields'

export default function RfqPanel({
  items,
  isExporting,
  onDownload,
  onRemove,
  onClear,
}) {
  if (items.length === 0) return null

  const categoryCount = new Set(items.map((item) => item.category)).size

  return (
    <section
      id="rfq-section"
      aria-label="RFQ Items"
      className="relative z-10 mt-14 rounded-lg border border-white/10 bg-ink/90 p-5 shadow-lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-[15px] font-semibold text-white">
            Your RFQ Workbook{' '}
            <span className="ml-2 rounded-full bg-lime/20 px-2.5 py-0.5 text-[11px] text-lime">
              {items.length} item{items.length > 1 ? 's' : ''} &middot;{' '}
              {categoryCount} sheet{categoryCount > 1 ? 's' : ''}
            </span>
          </h2>
          <p className="mt-1 text-[11px] text-white/60">
            Includes an <span className="text-white/85">RFQ Summary</span> tab
            plus a dedicated Excel sheet for each requested product.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClear}
            className="rounded-full border border-white/15 px-4 py-1.5 text-[11px] font-semibold text-white/70 transition-colors hover:border-white/30 hover:text-white"
          >
            Clear All
          </button>
          <button
            type="button"
            disabled={isExporting}
            onClick={onDownload}
            className="rounded-full bg-brand-grad px-5 py-1.5 text-[11px] font-semibold text-white transition-[filter] hover:brightness-110 disabled:opacity-60"
          >
            {isExporting ? 'Generating Excel...' : 'Download Excel (.xlsx)'}
          </button>
        </div>
      </div>

      <ul className="mt-4 space-y-3">
        {items.map((item, idx) => {
          const filledEntries = fields
            .map((f) => ({
              label: f.label,
              value: item.values?.[f.name]?.trim(),
            }))
            .filter((entry) => entry.value)

          return (
            <li
              key={item.id}
              className="rounded-md border border-white/10 bg-chip/80 p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="rounded bg-ocean px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                    #{idx + 1} &middot; {item.category}
                  </span>
                  <span className="text-[11px] text-white/50">
                    Sheet: <span className="text-white/80">{item.category}</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  className="text-[11px] font-semibold text-white/50 transition-colors hover:text-red-400"
                >
                  Remove
                </button>
              </div>

              {filledEntries.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {filledEntries.map((entry) => (
                    <span
                      key={entry.label}
                      className="rounded-full bg-field px-2.5 py-1 text-[10.5px] text-white/90"
                    >
                      <span className="text-white/55">{entry.label}:</span>{' '}
                      {entry.value}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-2.5 text-[11px] italic text-white/50">
                  No individual property fields selected (details provided in
                  description).
                </p>
              )}

              {item.description && (
                <p className="mt-3 rounded bg-field/60 px-3 py-2 text-[11px] text-white/85">
                  <span className="font-semibold text-lime">Description: </span>
                  {item.description}
                </p>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

