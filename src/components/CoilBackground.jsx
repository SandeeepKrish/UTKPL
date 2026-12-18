// Original wireframe coil, drawn with SVG ellipses (decorative, behind the form)
export default function CoilBackground() {
  const rings = Array.from({ length: 26 }, (_, i) => i)
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 800"
      className="pointer-events-none absolute right-[-120px] top-[40px] h-[860px] w-[860px] opacity-40"
    >
      <defs>
        <radialGradient id="fade" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity=".05" />
          <stop offset="100%" stopColor="#fff" stopOpacity=".55" />
        </radialGradient>
      </defs>
      <g transform="rotate(-32 400 400)" fill="none" stroke="url(#fade)" strokeWidth="1.2">
        {rings.map((i) => (
          <ellipse key={i} cx={200 + i * 16} cy="400" rx={70 + i * 4} ry={250 + i * 3} />
        ))}
        {rings.map((i) => (
          <ellipse key={`b${i}`} cx={210 + i * 16} cy="400" rx={50 + i * 3} ry={230 + i * 3} strokeOpacity=".5" />
        ))}
      </g>
    </svg>
  )
}
