import { useEffect, useRef, type ReactNode, type ElementType } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  variant?: 'up' | 'fade' | 'mask' | 'scale';
  delay?: number;
  duration?: number;
};

/**
 * Scroll-triggered GSAP reveal wrapper.
 * Uses gsap.from so elements remain cleanly visible if JS/ScrollTrigger is skipped or reduced-motion is enabled.
 */
export default function Reveal({
  children,
  as: Tag = 'div',
  className = '',
  variant = 'up',
  delay = 0,
  duration = 0.95,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const fromVars: gsap.TweenVars =
        variant === 'mask'
          ? { clipPath: 'inset(0 0 100% 0)', opacity: 0.95 }
          : variant === 'fade'
            ? { opacity: 0 }
            : variant === 'scale'
              ? { opacity: 0, scale: 0.95 }
              : { opacity: 0, y: 36 };

      gsap.from(el, {
        ...fromVars,
        duration,
        delay,
        ease: 'power3.out',
        clearProps: 'transform,opacity,clipPath',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [variant, delay, duration]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/** Staggers direct children on scroll — ideal for card grids and timelines. */
export function StaggerGroup({
  children,
  className = '',
  stagger = 0.1,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !el.children.length) return;

    const ctx = gsap.context(() => {
      gsap.from(el.children, {
        opacity: 0,
        y: 32,
        duration: 0.85,
        stagger,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [stagger]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Word-by-word display heading reveal. */
export function SplitHeading({
  text,
  className = '',
  delay = 0,
  as: HeadingTag = 'h1',
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3';
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const words = el.querySelectorAll('[data-word]');
    if (!words.length) return;

    const ctx = gsap.context(() => {
      gsap.from(words, {
        opacity: 0,
        yPercent: 105,
        duration: 0.95,
        stagger: 0.065,
        delay,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [delay, text]);

  return (
    <HeadingTag ref={ref} className={className}>
      {text.split(' ').map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden align-bottom">
          <span data-word className="inline-block">
            {w}&nbsp;
          </span>
        </span>
      ))}
    </HeadingTag>
  );
}

/** Animated numeric stat counter triggered by ScrollTrigger. */
export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  className = '',
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const format = (n: number) => `${prefix}${Math.round(n).toLocaleString('en-IN')}${suffix}`;
    if (prefersReducedMotion()) {
      el.textContent = format(value);
      return;
    }

    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: value,
        duration: 1.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
        onUpdate: () => {
          el.textContent = format(obj.val);
        },
      });
    }, el);

    return () => ctx.revert();
  }, [value, prefix, suffix]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}
