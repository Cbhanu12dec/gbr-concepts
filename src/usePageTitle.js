import { useEffect } from 'react';
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | GBR Concepts LLC` : 'GBR Concepts LLC';
  }, [title]);
}
