export default function SectionTitle({ children }) {
  return (
    <div className="flex items-center gap-5">
      <span className="h-px flex-1 bg-white/90" />
      <h1 className="text-3xl font-semibold uppercase tracking-wide md:text-[28px]">{children}</h1>
      <span className="h-px flex-1 bg-white/90" />
    </div>
  )
}
