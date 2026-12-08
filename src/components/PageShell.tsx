import { useEffect, useRef, type ReactNode } from 'react';
import { Helmet } from 'react-helmet-async';
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap';
import Reveal, { SplitHeading } from '@/components/Reveal';
import { CtaBand } from '@/components/Sections';

type PageShellProps = {
  title: string;
  description: string;
  children: ReactNode;
  /** Render edge-to-edge under transparent header when starting with a full-bleed PageHero */
  bare?: boolean;
  /** Include bottom CTA band (default true) */
  withCta?: boolean;
};

/** Standard page wrapper: SEO title/description + smooth page entrance + ScrollTrigger refresh. */
export default function PageShell({
  title,
  description,
  children,
  bare = true,
  withCta = true,
}: PageShellProps) {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    ScrollTrigger.refresh();
    const el = mainRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        opacity: 0.4,
        y: 12,
        duration: 0.55,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, el);

    return () => ctx.revert();
  }, [title]);

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Helmet>
      <main ref={mainRef} className={bare ? '' : 'pt-20'}>
        {children}
      </main>
      {withCta && <CtaBand />}
    </>
  );
}

/** Section heading helper. */
export function SectionTitle({
  eyebrow,
  title,
  align = 'left',
}: {
  eyebrow?: string;
  title: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={align === 'center' ? 'text-center' : ''}>
      {eyebrow && (
        <Reveal variant="fade" className="mb-4">
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
      )}
      <SplitHeading
        as="h2"
        text={title}
        className={`font-display text-4xl font-light text-charcoal-900 md:text-5xl ${
          align === 'center' ? 'mx-auto max-w-3xl' : 'max-w-2xl'
        }`}
      />
    </div>
  );
}
