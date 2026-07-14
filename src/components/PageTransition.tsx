import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Wraps page content with a fade/slide-in transition on route change.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const [show, setShow] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setShow(false);
    window.scrollTo(0, 0);
    const t = setTimeout(() => setShow(true), 50);
    return () => clearTimeout(t);
  }, [location.pathname]);

  return (
    <div
      className={`transition-all duration-500 ease-out ${
        show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      {children}
    </div>
  );
}
