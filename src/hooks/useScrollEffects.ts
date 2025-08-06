import { useEffect, useState } from 'react';

export const useScrollEffects = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [showScrollUp, setShowScrollUp] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      // Sticky Navbar
      if (scrollY > 20) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }

      // Scroll up button
      if (scrollY > 500) {
        setShowScrollUp(true);
      } else {
        setShowScrollUp(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return { isSticky, showScrollUp, scrollToTop };
};
