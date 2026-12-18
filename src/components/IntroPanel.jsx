export default function IntroPanel({ value, onChange }) {
  return (
    <aside className="relative z-10">
      <h2 className="text-[19px] font-medium leading-8">
        <span className="border-b-2 border-lime">Create the perfect solution</span>
        <br />to match your application.
      </h2>
      <p className="mt-6 max-w-[310px] text-[11.5px] font-semibold leading-[18px]">
        Our product design services are free of charge to all aerospace and defense-based customers
        if the scope of the request has been reviewed and accepted by UTKPL management. Whether
        you&rsquo;re looking for a completely unique solution (outside of our current product list),
        a slight modification to an existing UTKPL product, or a product design that meets an
        existing drawing, we have you covered.
      </p>

      <div className="mt-12 rounded-md bg-ink/95 p-4 shadow-[0_0_0_1px_rgba(255,255,255,.03)] md:-ml-12 md:w-[390px]">
        <label htmlFor="additional" className="mb-1 block text-[11px] font-semibold">
          Description / Additional Features
        </label>
        <p className="mb-3 text-[10px] text-white/55">
          Leave any unknown property blank and describe what you want here—it will be included in your Excel sheet.
        </p>
        <textarea id="additional" value={value} onChange={(e) => onChange(e.target.value)}
          placeholder="Describe custom requirements, missing specs, or what you want built..." rows={4}
          className="w-full resize-none rounded-md bg-field p-3 text-[11px] font-semibold placeholder:text-white/40" />
      </div>
    </aside>
  )
}
