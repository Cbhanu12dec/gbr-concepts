import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../assets/logo.svg';

const PAGES = [
  ['/', 'Home'],
  ['/services', 'Services'],
  ['/about', 'About'],
  ['/careers', 'Careers'],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const button = useRef(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="nav">
      <div className="in">
        <div className="bar">
          <Link className="logo" to="/" viewTransition>
            <img src={logo} alt="GBR Concepts LLC, home" width="185" height="42" />
          </Link>
          <button
            id="menu"
            ref={button}
            aria-expanded={open}
            aria-controls="links"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M2 6h18M2 11h18M2 16h18" />
            </svg>
          </button>
          <nav className={open ? 'links open' : 'links'} id="links" aria-label="Main">
            {PAGES.map(([to, label]) => (
              <NavLink key={to} to={to} end onClick={close} viewTransition>
                {label}
              </NavLink>
            ))}
            <NavLink className="go" to="/contact" onClick={close} viewTransition>
              Contact us
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}
