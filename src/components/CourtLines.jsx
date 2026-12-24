// Top-down tennis court, drawn to scale (78 x 36 ft)
export default function CourtLines({ className = '' }) {
  return (
    <svg viewBox="-1 -1 80 38" fill="none" stroke="currentColor" strokeWidth="0.3" aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <path d="M0 0H78V36H0ZM0 4.5H78M0 31.5H78M18 4.5V31.5M60 4.5V31.5M18 18H60M39 -1V37M0 18H1M77 18H78" />
    </svg>
  );
}
