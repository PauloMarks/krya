/** Decorative emerald perspective lines shared by internal-page openings. */
export default function ServiceArtwork() {
  return (
    <div className="service-artwork" aria-hidden="true">
      <svg className="service-flow-lines" viewBox="0 0 1440 650" preserveAspectRatio="none">
        <g>
          {Array.from({ length: 16 }).map((_, i) => (
            <path key={i} d={`M ${1440 - i * 24} ${650 - i * 10} C ${1120 - i * 9} ${560 - i * 16}, ${980 - i * 5} ${210 + i * 9}, ${760 - i * 3} ${55 + i * 10}`} />
          ))}
          {Array.from({ length: 8 }).map((_, i) => <path key={`h-${i}`} d={`M520 ${510 + i * 24} C 850 ${450 + i * 12}, 1180 ${360 + i * 22}, 1440 ${250 + i * 30}`} />)}
        </g>
        <path className="service-flow-accent" d="M520 510 C 850 450, 1180 360, 1440 250" />
      </svg>
      <div className="service-artwork-rule" />
      <span className="type-mono">KRYA / DESIGN + ENGINEERING</span>
    </div>
  );
}
