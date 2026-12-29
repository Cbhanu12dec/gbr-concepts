import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ORIGIN, notFound, pages } from './data/pages.js';

function setTag(selector, tag, attributes) {
  const el = document.head.querySelector(selector) ?? document.head.appendChild(document.createElement(tag));
  Object.entries(attributes).forEach(([k, v]) => el.setAttribute(k, v));
}

// Keeps the title, description and canonical address right as visitors move between pages.
export function usePageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const page = pages[path];
    const { title, description } = page ?? notFound;
    document.title = title;
    setTag('meta[name=description]', 'meta', { name: 'description', content: description });
    setTag('meta[name=robots]', 'meta', { name: 'robots', content: page ? 'index,follow' : 'noindex' });
    if (page) setTag('link[rel=canonical]', 'link', { rel: 'canonical', href: ORIGIN + path });
    else document.head.querySelector('link[rel=canonical]')?.remove();
  }, [pathname]);
}
