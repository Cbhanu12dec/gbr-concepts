import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../motion.js';

const STEPS = [
  [
    'Discover',
    'We talk to the people who use and support the system, and read the code, contracts and data behind it.',
    'A written assessment with risks and options',
  ],
  [
    'Plan',
    'We agree scope, milestones, budget and what “done” means before any build work starts.',
    'A statement of work with dated milestones',
  ],
  [
    'Build',
    'We deliver in short stages. You see working software at the end of each one and decide what comes next.',
    'Tested releases and a regular status report',
  ],
  [
    'Hand over',
    'We go live with your team, train them, and stay available while the system settles in.',
    'Source code, documentation and training',
  ],
];

export default function ProcessSteps() {
  const list = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setProgress(1);
      return;
    }
    const update = () => {
      const r = list.current.getBoundingClientRect();
      setProgress(Math.max(0, Math.min(1, (window.innerHeight * 0.82 - r.top) / (Math.max(r.height, 260) * 0.95))));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className="track" style={{ '--p': progress }}>
      <svg className="rail" viewBox="0 0 1000 30" preserveAspectRatio="none" aria-hidden="true">
        <path vectorEffect="non-scaling-stroke" d="M0 15H1000" />
        <path className="fill" pathLength="1" d="M0 15H1000" />
      </svg>
      <ol className="steps" ref={list}>
        {STEPS.map(([title, text, get], i) => (
          <li key={title} className={progress > i / 4 + 0.02 ? 'on' : ''}>
            <h3>{title}</h3>
            <p>{text}</p>
            <p className="get">
              <b>You receive</b>
              {get}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
