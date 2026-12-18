const base =
  'h-[28px] w-full rounded-full bg-field px-3 text-[11px] font-semibold text-white placeholder:text-white/40'

const selectChevron =
  'appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'10\' height=\'6\' fill=\'none\' stroke=\'white\' stroke-width=\'1.6\'%3E%3Cpath d=\'m1 1 4 4 4-4\'/%3E%3C/svg%3E")] bg-[length:10px] bg-[right_12px_center] bg-no-repeat pr-7'

export default function Field({ field, value, onChange }) {
  const { name, label, type, options } = field
  const id = `f-${name}`
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="pl-3 text-[11px] font-semibold">{label}</label>

      {type === 'input' && (
        <input id={id} value={value} placeholder="Enter value"
          onChange={(e) => onChange(name, e.target.value)} className={base} />
      )}

      {type === 'select' && (
        <select id={id} value={value} onChange={(e) => onChange(name, e.target.value)}
          className={`${base} ${selectChevron} ${value ? '' : 'text-white/40'}`}>
          <option value="">Enter value</option>
          {options.map((o) => <option key={o} value={o} className="bg-field text-white">{o}</option>)}
        </select>
      )}

      {type === 'option' && (
        <select id={id} value={value} onChange={(e) => onChange(name, e.target.value)}
          className={`${base} ${selectChevron} ${value ? '' : 'text-white/40'}`}>
          <option value="">Select your option</option>
          <option value="Yes" className="bg-field text-white">Yes</option>
          <option value="No" className="bg-field text-white">No</option>
        </select>
      )}
    </div>
  )
}
