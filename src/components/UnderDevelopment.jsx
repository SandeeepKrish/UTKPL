export default function UnderDevelopment({ tab, onBack }) {
  return (
    <section
      aria-label={`${tab} under development`}
      className="relative z-10 flex min-h-[55vh] flex-col items-center justify-center px-4 text-center"
    >
      <span className="rounded-full border border-lime/40 bg-chip px-4 py-1 text-[11px] font-semibold uppercase tracking-widest text-lime">
        {tab}
      </span>
      <h2 className="mt-5 text-3xl font-semibold uppercase tracking-wide md:text-4xl">
        Under Development
      </h2>
      <p className="mt-3 max-w-[420px] text-[12px] leading-relaxed text-white/65">
        The <span className="font-semibold text-white">{tab}</span> page is currently under
        development. Please check back soon or return to Build a Solution.
      </p>
      <button
        type="button"
        onClick={onBack}
        className="mt-7 h-[32px] rounded-full bg-brand-grad px-7 text-[12px] font-semibold text-white transition-[filter] hover:brightness-110"
      >
        Back to Products
      </button>
    </section>
  )
}
