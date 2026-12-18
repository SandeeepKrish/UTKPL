import { fields } from '../data/fields'
import Field from './Field'

export default function PropertiesForm({
  category,
  values,
  error,
  isExporting,
  onChange,
  onSubmit,
}) {
  return (
    <form onSubmit={onSubmit} className="mt-10">
      <h2 className="mb-4 text-[12px] font-semibold">
        Properties <span className="text-lime">&mdash; {category}</span>
      </h2>
      <div className="grid max-w-[440px] grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
        {fields.map((f) => (
          <Field key={f.name} field={f} value={values[f.name] ?? ''} onChange={onChange} />
        ))}
      </div>
      {error && (
        <p role="alert" className="mt-5 max-w-[432px] text-[11px] font-semibold text-amber-400">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={isExporting}
        className="mt-7 h-[32px] w-full max-w-[432px] rounded-full bg-brand-grad text-[12px] font-semibold transition-[filter] hover:brightness-110 disabled:opacity-60"
      >
        {isExporting ? 'Adding to RFQ...' : 'Add to RFQ'}
      </button>
      <p className="mt-2 max-w-[432px] text-center text-[10px] text-white/50">
        Adds <span className="text-white/80">{category}</span> to its own worksheet and downloads your `.xlsx` file.
      </p>
    </form>
  )
}
