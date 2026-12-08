import { useEffect, useRef, useState, type ReactNode } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { type ImageSlot } from '@/config/site';

type PlaceholderImageProps = {
  slot: ImageSlot;
  className?: string;
  /** Subtle ScrollTrigger scrub parallax on desktop when motion is allowed */
  parallax?: boolean;
  /** Eager load for above-the-fold hero images */
  priority?: boolean;
  /** Optional object-position adjustment */
  objectPosition?: string;
  children?: ReactNode;
};

export default function PlaceholderImage({
  slot,
  className = '',
  parallax = false,
  priority = false,
  objectPosition = 'center center',
  children,
}: PlaceholderImageProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!parallax || prefersReducedMotion()) return;
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: -6, scale: 1.12 },
        {
          yPercent: 6,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      );
    }, wrap);

    return () => ctx.revert();
  }, [parallax]);

  return (
    <div ref={wrapRef} className={`relative overflow-hidden bg-charcoal-900 ${className}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-charcoal-900 via-charcoal-800 to-charcoal-900 bg-[length:200%_100%] animate-shimmer"
        />
      )}
      <img
        ref={imgRef}
        src={slot.image}
        alt={slot.label}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onLoad={() => setLoaded(true)}
        style={{ objectPosition }}
        className={`h-full w-full object-cover transition-opacity duration-700 ease-luxe ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {children}
    </div>
  );
}
