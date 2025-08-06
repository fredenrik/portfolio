import { useEffect, useState } from 'react';
import type { RefObject } from 'react';

export const useIntersectionObserver = (
  ref: RefObject<Element | null>,
  options: IntersectionObserverInit = {}
) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
      if (entry.isIntersecting && !hasIntersected) {
        setHasIntersected(true);
      }
    }, options);

    observer.observe(ref.current);

    return () => {
      observer.disconnect();
    };
  }, [
    ref,
    options.threshold,
    options.root,
    options.rootMargin,
    hasIntersected,
  ]);

  return { isIntersecting, hasIntersected };
};
