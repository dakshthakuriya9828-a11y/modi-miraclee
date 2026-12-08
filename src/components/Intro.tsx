import { useEffect, useRef } from 'react';
import { ChevronRight, Sparkles } from 'lucide-react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { site } from '@/config/site';

/**
 * Grand Cinematic Luxury Wedding Invitation Opening Sequence:
 * 1. Royal charcoal velvet stage with candlelight glow and Indian filigree ornament.
 * 2. 3D-perspective luxury wedding invitation cover with crimson-gold wax seal.
 * 3. Realistic 3D book-cover hinge opening revealing the inner vellum invitation sheet.
 * 4. Split-letter champagne gold reveal of MODI MIRACLE RESORT & Jaipur wedding identity.
 * 5. Smooth golden veil lift into the full-screen resort hero.
 * Always skippable via Skip Intro; respects prefers-reduced-motion; supports manual replay.
 */
export default function Intro({
  open,
  onDone,
}: {
  open: boolean;
  onDone: () => void;
}) {
  const rootRef = useRef<HTMLDialogElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const skipTweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (!open) return;
    if (prefersReducedMotion()) {
      onDone();
      return;
    }

    const root = rootRef.current;
    if (!root) return;

    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    root.showModal();
    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: onDone,
      });
      tlRef.current = tl;

      tl.fromTo(
        '[data-intro-book]',
        { opacity: 0, scale: 0.88, y: 30, rotateX: 10 },
        { opacity: 1, scale: 1, y: 0, rotateX: 4, duration: 1.05, ease: 'power3.out' },
      )
        .fromTo(
          '[data-intro-seal]',
          { scale: 0.7, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.65, ease: 'back.out(1.6)' },
          '-=0.45',
        )
        // Wax seal breaks & lifts
        .to('[data-intro-seal]', {
          scale: 1.12,
          opacity: 0,
          duration: 0.55,
          delay: 0.45,
          ease: 'power2.in',
        })
        // 3D Luxury Cover swings open realistically on left hinge
        .to(
          '[data-intro-cover]',
          {
            rotateY: -158,
            duration: 1.55,
            ease: 'power3.inOut',
          },
          '-=0.15',
        )
        .fromTo(
          '[data-intro-inner-glow]',
          { opacity: 0 },
          { opacity: 1, duration: 0.8, ease: 'power2.out' },
          '-=1.0',
        )
        // Reveal inside invitation typography
        .fromTo(
          '[data-intro-eyebrow]',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
          '-=0.75',
        )
        .fromTo(
          '[data-intro-ch]',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.025, ease: 'power3.out' },
          '-=0.4',
        )
        .fromTo(
          '[data-intro-rule]',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, ease: 'power2.inOut' },
          '-=0.35',
        )
        .fromTo(
          '[data-intro-tagline]',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' },
          '-=0.35',
        )
        // Zoom gently into the invitation before curtain reveal
        .to('[data-intro-book]', {
          scale: 1.08,
          opacity: 0,
          duration: 0.75,
          delay: 0.9,
          ease: 'power2.in',
        })
        .to(
          root,
          {
            opacity: 0,
            duration: 0.75,
            ease: 'power2.inOut',
          },
          '-=0.4',
        );
    }, root);

    return () => {
      skipTweenRef.current?.kill();
      skipTweenRef.current = null;
      tlRef.current = null;
      ctx.revert();
      root.close();
      document.body.style.overflow = previousOverflow;
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
    };
  }, [open, onDone]);

  const skip = () => {
    const root = rootRef.current;
    if (!root?.open || skipTweenRef.current) return;
    tlRef.current?.pause();
    skipTweenRef.current = gsap.to(root, {
      opacity: 0,
      duration: 0.35,
      ease: 'power2.out',
      onComplete: onDone,
    });
  };

  if (!open) return null;

  const title = site.name.toUpperCase();

  return (
    <dialog
      ref={rootRef}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none flex-col items-center justify-center overflow-hidden bg-charcoal-950 px-4 text-inherit open:flex"
      aria-label="Modi Miracle Resort Royal Invitation Opening"
      onCancel={(event) => {
        event.preventDefault();
        skip();
      }}
    >
      {/* Candlelight radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(201,169,106,0.18),transparent_60%),radial-gradient(circle_at_50%_85%,rgba(100,26,36,0.18),transparent_55%)]"
      />

      {/* Subtle architectural frame lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-champagne-500/15 md:inset-8"
      />

      {/* 3D Invitation Book Stage */}
      <div className="perspective-1800 relative flex w-full max-w-[360px] items-center justify-center sm:max-w-[430px] md:max-w-[490px]">
        <div
          data-intro-book
          className="preserve-3d relative aspect-[3/4] w-full max-h-[72vh] shadow-[0_35px_90px_rgba(0,0,0,0.8)]"
        >
          {/* Inner Invitation Page (visible as cover swings open) */}
          <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden border border-champagne-500/50 bg-gradient-to-b from-ivory-50 via-ivory-100 to-beige-100 px-6 py-10 text-center">
            <div
              data-intro-inner-glow
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(201,169,106,0.18),transparent_65%)]"
            />
            {/* Corner ornaments */}
            <div className="pointer-events-none absolute inset-3 border border-champagne-600/35" />
            <div className="pointer-events-none absolute inset-5 border border-champagne-600/20" />

            <div className="relative z-10 flex flex-col items-center">
              <Sparkles className="mb-3 h-5 w-5 text-champagne-600" strokeWidth={1.4} />
              <p
                data-intro-eyebrow
                className="font-body text-[10px] uppercase tracking-widest2 text-champagne-700 sm:text-[11px]"
              >
                You Are Cordially Invited
              </p>

              <h2 className="mt-5 font-crest text-2xl font-medium tracking-[0.14em] text-charcoal-950 sm:text-3xl md:text-4xl">
                {title.split('').map((ch, idx) => (
                  <span data-intro-ch key={idx} className="inline-block whitespace-pre">
                    {ch === ' ' ? '\u00A0' : ch}
                  </span>
                ))}
              </h2>

              <span
                data-intro-rule
                className="my-5 h-px w-24 origin-center bg-gradient-to-r from-transparent via-champagne-600 to-transparent"
              />

              <div data-intro-tagline className="space-y-2">
                <p className="font-display text-lg italic text-charcoal-800 sm:text-xl">
                  Jaipur · Rajasthan
                </p>
                <p className="font-body text-[10px] uppercase tracking-widest2 text-charcoal-700/75">
                  Banquet Hall · Wedding Garden · Up to 5,000 Guests
                </p>
              </div>
            </div>
          </div>

          {/* 3D Hinged Front Cover */}
          <div
            data-intro-cover
            style={{ transformOrigin: 'left center' }}
            className="preserve-3d backface-hidden absolute inset-0 flex flex-col items-center justify-center border border-champagne-500/45 bg-gradient-to-br from-charcoal-900 via-charcoal-950 to-[#0B0A09] p-8 text-center shadow-2xl"
          >
            {/* Gold foil double border */}
            <div className="pointer-events-none absolute inset-4 border border-champagne-500/40" />
            <div className="pointer-events-none absolute inset-6 border border-champagne-500/20" />

            {/* Royal Mandala Crest SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="mb-5 h-20 w-20 text-champagne-500/75 sm:h-24 sm:w-24"
              fill="none"
            >
              <circle cx="60" cy="60" r="52" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
              <circle cx="60" cy="60" r="42" stroke="currentColor" strokeWidth="0.9" />
              <path
                d="M60 12 L68 38 L94 30 L76 52 L104 60 L76 68 L94 90 L68 82 L60 108 L52 82 L26 90 L44 68 L16 60 L44 52 L26 30 L52 38 Z"
                stroke="currentColor"
                strokeWidth="0.7"
                opacity="0.65"
              />
            </svg>

            <p className="font-body text-[10px] uppercase tracking-widest2 text-champagne-400">
              A Royal Wedding Destination
            </p>
            <p className="mt-3 font-display text-3xl font-light tracking-wide text-ivory-100 sm:text-4xl">
              Modi Miracle
            </p>
            <p className="mt-1 font-body text-[10px] uppercase tracking-widest2 text-champagne-500/80">
              Resort · Jaipur
            </p>

            {/* Royal Crimson & Gold Wax Seal */}
            <div
              data-intro-seal
              className="mt-8 flex h-20 w-20 items-center justify-center rounded-full border-2 border-champagne-400/70 bg-gradient-to-br from-royal-800 to-royal-900 shadow-[0_8px_25px_rgba(0,0,0,0.65)]"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-champagne-300/60">
                <span className="font-crest text-2xl font-semibold text-champagne-300">M</span>
              </div>
            </div>

            <p className="mt-6 font-body text-[9px] uppercase tracking-widest2 text-ivory-100/45">
              Opening Invitation
            </p>
          </div>
        </div>
      </div>

      {/* Always-visible Skip Intro button */}
      <div className="absolute bottom-6 inset-x-0 flex justify-center sm:bottom-8">
        <button
          type="button"
          onClick={skip}
          className="inline-flex items-center gap-2 border border-champagne-500/40 bg-charcoal-950/80 px-6 py-2.5 font-body text-[11px] uppercase tracking-widest2 text-ivory-100/90 backdrop-blur-md transition-all duration-300 hover:border-champagne-400 hover:bg-champagne-500 hover:text-charcoal-950 focus:outline-none focus:ring-2 focus:ring-champagne-400"
        >
          Skip Intro <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </dialog>
  );
}
