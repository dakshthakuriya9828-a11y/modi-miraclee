import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/** Elegant back-to-top button that appears after scrolling down. */
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className={`fixed bottom-6 left-6 z-40 flex h-11 w-11 items-center justify-center border border-champagne-600/50 bg-charcoal-950/80 text-champagne-500 backdrop-blur-sm transition-all duration-500 ease-luxe hover:bg-champagne-600 hover:text-charcoal-900 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
