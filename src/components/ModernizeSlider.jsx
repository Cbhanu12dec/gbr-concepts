import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../motion.js';

const LEGACY = [
  [16, 22, 'Desktop app'],
  [50, 15, 'Shared drive'],
  [84, 28, 'Office SQL server'],
  [16, 50, 'Paper forms'],
  [55, 52, 'Nightly batch job'],
  [84, 78, 'Spread\u00adsheets'],
  [18, 80, 'FTP transfers'],
  [50, 85, 'Manual re-entry'],
];
const MODERN = [
  [16, 20, 'Web portal'],
  [16, 50, 'Single sign-on'],
  [16, 80, 'Mobile app'],
  [50, 50, 'API layer', 'hub'],
  [84, 20, 'Cloud database'],
  [84, 50, 'Live data pipeline'],
  [84, 80, 'Dash\u00adboards'],
];
const START = 10,
  REST = 58;

function Side({ className, path, nodes, glass }) {
  return (
    <div className={`side ${className}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={path} />
      </svg>
      {nodes.map(([x, y, label, extra = '']) => (
        <div key={label} className={`node ${glass ? 'glass' : ''} ${extra}`} style={{ left: `${x}%`, top: `${y}%` }}>
          {label}
        </div>
      ))}
    </div>
  );
}

export default function ModernizeSlider() {
  const box = useRef(null),
    touched = useRef(false);
  const [value, setValue] = useState(() => (prefersReducedMotion() ? REST : START));

  // Sweeps across once, the first time it scrolls into view
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        const start = performance.now();
        const step = (now) => {
          if (touched.current) return;
          const k = Math.max(0, Math.min(1, (now - start) / 1700));
          setValue(START + (REST - START) * (1 - (1 - k) ** 3));
          if (k < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.45 },
    );
    seen.observe(box.current);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="wipe" ref={box} style={{ '--x': `${value}%` }}>
        <Side
          className="old"
          nodes={LEGACY}
          path="M16 22 50 15 84 28 16 50 55 52 84 78 18 80 50 15 55 52 16 22 84 78M84 28 18 80M50 85 16 50 84 28 50 85 55 52"
        />
        <Side
          className="new"
          glass
          nodes={MODERN}
          path="M16 20H30L36 50H50M16 50H50M16 80H30L36 50M50 50H84M50 50H64L70 20H84M64 50 70 80H84"
        />
        <input
          type="range"
          id="mix"
          min="4"
          max="96"
          value={value}
          aria-label="Show more of the modernized system"
          aria-valuetext={`${Math.round(value)}% modernized`}
          onChange={(e) => {
            touched.current = true;
            setValue(+e.target.value);
          }}
        />
        <div className="pane" aria-hidden="true">
          <svg viewBox="0 0 30 24">
            <path d="m9 5-7 7 7 7M21 5l7 7-7 7" />
          </svg>
        </div>
      </div>
      <div className="ends">
        <span>Modernized</span>
        <span>Legacy</span>
      </div>
    </>
  );
}
