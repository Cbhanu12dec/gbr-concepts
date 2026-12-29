import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../motion.js';

const LAYERS = [
  {
    name: 'Applications',
    text: 'Web, mobile and internal tools, built or rebuilt around how your people work.',
    art: (
      <>
        <rect x="4" y="10" width="92" height="80" rx="6" />
        <path d="M4 28h92M36 28v62M48 44h36M48 58h36M48 72h22" />
      </>
    ),
  },
  {
    name: 'Data and AI',
    text: 'One trusted source for your numbers, with reporting and AI built on top of it.',
    art: <path d="M6 94h88M16 94V62h14v32M43 94V38h14v56M70 94V14h14v80" />,
  },
  {
    name: 'Cloud platform',
    text: 'Azure, AWS or Google Cloud, set up so that cost, access and releases stay under control.',
    art: (
      <>
        <rect x="6" y="6" width="34" height="34" rx="4" />
        <rect x="60" y="6" width="34" height="34" rx="4" />
        <rect x="6" y="60" width="34" height="34" rx="4" />
        <rect x="60" y="60" width="34" height="34" rx="4" />
        <path d="M40 23h20M40 77h20M23 40v20M77 40v20" />
      </>
    ),
  },
  {
    name: 'Security',
    text: 'Identity, monitoring and compliance planned from the start, beneath everything else.',
    art: (
      <>
        <path d="M50 6 88 20v28c0 24-16 38-38 46C28 86 12 72 12 48V20Z" />
        <path d="m32 49 13 14 24-27" />
      </>
    ),
  },
];
const y = (i) => 100 + i * 93; // centre of each plate in stage units
const top = (n) => `calc(${n} * var(--u))`;

export default function GlassStack() {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const hold = (i) => {
    setHeld(true);
    setActive(i);
  };

  useEffect(() => {
    if (held || prefersReducedMotion()) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % LAYERS.length), 4200);
    return () => clearInterval(timer);
  }, [held]);

  return (
    <div className="rig">
      <div className="stage">
        <svg className="leads" viewBox="0 0 560 478" aria-hidden="true">
          {LAYERS.map((l, i) => (
            <g key={l.name} className={i === active ? 'on' : ''}>
              <path d={`M313 ${y(i)}h35l18-18h12`} />
              <circle cx="385" cy={y(i) - 18} r="6" />
            </g>
          ))}
        </svg>
        {/* Bottom plate first, so each pane frosts the one beneath it */}
        {LAYERS.map((l, i) => (
          <div
            key={l.name}
            className={i === active ? 'plate on' : 'plate'}
            style={{ top: top(y(i)), animationDelay: `${i - 4}s` }}
            onClick={() => hold(i)}
          >
            <svg viewBox="0 0 100 100" aria-hidden="true">
              {l.art}
            </svg>
          </div>
        )).reverse()}
        {LAYERS.map((l, i) => (
          <button
            key={l.name}
            type="button"
            className={i === active ? 'tag on' : 'tag'}
            style={{ top: top(y(i) - 18) }}
            aria-pressed={i === active}
            onClick={() => hold(i)}
            onPointerEnter={(e) => e.pointerType === 'mouse' && hold(i)}
          >
            {l.name}
          </button>
        ))}
      </div>
      <p className="say glass">{LAYERS[active].text}</p>
    </div>
  );
}
