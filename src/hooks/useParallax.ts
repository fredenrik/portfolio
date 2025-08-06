import { useEffect } from 'react';
import type { RefObject } from 'react';

export const useParallax = (
  parallaxRef: RefObject<HTMLElement | null>,
  contentRef: RefObject<HTMLElement | null>
) => {
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;

      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translateY(${scrollTop * 0.5}px)`;
      }

      if (contentRef.current) {
        contentRef.current.style.transform = `translateY(${scrollTop * -0.2}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [parallaxRef, contentRef]);
};
