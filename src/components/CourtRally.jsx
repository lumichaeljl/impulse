import { useEffect, useRef } from 'react';

// Court positions are in feet (78 x 36), seen from the sideline in perspective
const project = (x, y) => {
  const scale = 60 / (60 + y);
  return [500 + (x - 39) * 11.5 * scale, 400 - (1 - scale) * 450];
};
const line = (x1, y1, x2, y2) => `M${project(x1, y1)}L${project(x2, y2)}`;

const courtLines = [
  line(0, 0, 78, 0), line(0, 36, 78, 36), line(0, 0, 0, 36), line(78, 0, 78, 36),
  line(0, 4.5, 78, 4.5), line(0, 31.5, 78, 31.5),
  line(18, 4.5, 18, 31.5), line(60, 4.5, 60, 31.5), line(18, 18, 60, 18),
];
const [netX, netNearY] = project(39, 0);
const [, netFarY] = project(39, 36);

const FIRST_BOUNCE = 0.25;
const BOUNCE_GAP = 0.3;

function ballHeight(t) {
  if (t < FIRST_BOUNCE) return 200 * (1 - (t / FIRST_BOUNCE) ** 2);
  const p = ((t - FIRST_BOUNCE) % BOUNCE_GAP) / BOUNCE_GAP;
  return 4 * p * (1 - p) * 170;
}

// Decorative: the ball crosses the court as the page scrolls. Expects to sit near the top of the page.
export default function CourtRally({ className = '' }) {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    const ball = svg.querySelector('[data-ball]');
    const shadow = svg.querySelector('[data-shadow]');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      // Finish before the court has scrolled out of view
      const distance = (svg.getBoundingClientRect().bottom + window.scrollY) * 0.6;
      const t = reduceMotion.matches ? 0.4 : Math.min(1, Math.max(0, window.scrollY / distance));
      const [x, y] = project(6 + t * 66, 18);
      const h = ballHeight(t);
      ball.setAttribute('transform', `translate(${x} ${y - 20 - h}) rotate(${t * 540})`);
      shadow.setAttribute('transform', `translate(${x} ${y}) scale(${1 - h / 400})`);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    reduceMotion.addEventListener('change', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      reduceMotion.removeEventListener('change', update);
    };
  }, []);

  return (
    <svg ref={svgRef} viewBox="40 30 920 380" aria-hidden="true" className={className}>
      <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" className="text-white/50">
        {courtLines.map((d, i) => (
          <path key={d} d={d} pathLength="1" strokeDasharray="1" className="draw" style={{ animationDelay: `${i * 90}ms` }} />
        ))}
      </g>
      <path d={`M${netX} ${netNearY}V${netFarY - 25}`} stroke="currentColor" strokeWidth="7" className="text-white/80" />
      <ellipse data-shadow rx="24" ry="6" fill="#000" fillOpacity="0.45" />
      <g data-ball>
        <circle r="20" className="fill-ball" />
        <path d="M-14 -14Q0 0 -14 14M14 -14Q0 0 14 14" fill="none" stroke="#fff" strokeWidth="3" />
      </g>
    </svg>
  );
}
