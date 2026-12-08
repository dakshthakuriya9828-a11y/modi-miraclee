import { type ReactNode } from 'react';
import { ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal, { SplitHeading } from './Reveal';
import PlaceholderImage from './PlaceholderImage';
import { site, type ImageSlot } from '@/config/site';

/** Slim gold rule with uppercase label. */
export function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <Reveal variant="fade" className="mb-5 flex items-center gap-4">
      <span className="divider-gold" />
      <span className={`eyebrow ${light ? '!text-champagne-400' : ''}`}>{children}</span>
    </Reveal>
  );
}

/** Full-bleed page hero with layered gradient overlay and animated display title. */
export function PageHero({
  slot,
  eyebrow,
  title,
  subtitle,
  height = 'h-[74vh] min-h-[480px]',
}: {
  slot: ImageSlot;
  eyebrow: string;
  title: string;
  subtitle?: string;
  height?: string;
}) {
  return (
    <section className={`relative flex items-end overflow-hidden bg-charcoal-950 ${height}`}>
      <div className="absolute inset-0">
        <PlaceholderImage slot={slot} className="h-full w-full" parallax priority />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/55 to-charcoal-950/35" />
      <div className="container-luxe relative z-10 pb-14 pt-28 md:pb-20">
        <Reveal variant="fade">
          <p className="eyebrow mb-4 !text-champagne-400">{eyebrow}</p>
        </Reveal>
        <SplitHeading
          text={title}
          className="max-w-4xl font-display text-4xl font-light text-ivory-100 sm:text-5xl md:text-7xl"
        />
        {subtitle && (
          <Reveal delay={0.25} variant="fade">
            <p className="mt-5 max-w-2xl font-body text-sm font-light leading-relaxed text-ivory-100/85 md:text-base">
              {subtitle}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/** Numbered editorial feature block. */
export function FeatureRow({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <Reveal className="flex gap-5 border-t border-charcoal-900/10 py-6 md:gap-6 md:py-7">
      <span className="font-display text-2xl italic text-champagne-600">{index}</span>
      <div>
        <h3 className="mb-1.5 font-display text-2xl font-medium text-charcoal-900">{title}</h3>
        <p className="max-w-xl font-body text-sm font-light leading-relaxed text-charcoal-700">
          {children}
        </p>
      </div>
    </Reveal>
  );
}

/** Large call-to-action band with enquiry, WhatsApp, and phone options. */
export function CtaBand({
  title = 'Begin Your Celebration at Modi Miracle Resort',
  text = 'Share your preferred dates, venue choice, and expected guest count. Prices and arrangements are confirmed directly with our team.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-charcoal-950 py-20 md:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(201,169,106,0.18),transparent_60%)]" />
      <div className="container-luxe relative z-10 text-center">
        <Reveal variant="fade">
          <p className="eyebrow mb-4 !text-champagne-400">Enquiries &amp; Bookings</p>
        </Reveal>
        <SplitHeading
          as="h2"
          text={title}
          className="mx-auto max-w-3xl font-display text-4xl font-light text-ivory-100 md:text-5xl"
        />
        <Reveal delay={0.15} variant="fade">
          <p className="mx-auto mt-5 max-w-xl font-body text-sm font-light leading-relaxed text-ivory-100/75">
            {text}
          </p>
        </Reveal>
        <Reveal delay={0.25} variant="fade">
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link to="/enquiry" className="btn-luxe">
              Submit Enquiry <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 border border-[#258a53] bg-[#1F6E43]/25 px-7 py-3.5 font-body text-[11px] uppercase tracking-widest2 text-ivory-100 transition-all duration-500 hover:bg-[#1F6E43]"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Us
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2.5 border border-ivory-100/25 px-7 py-3.5 font-body text-[11px] uppercase tracking-widest2 text-ivory-100/85 transition-colors hover:border-champagne-400 hover:text-champagne-400"
            >
              <Phone className="h-4 w-4" /> {site.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Editorial split section — text beside a framed resort photograph. */
export function SplitSection({
  slot,
  title,
  eyebrow,
  children,
  reverse = false,
  aspect = 'aspect-[4/5]',
}: {
  slot: ImageSlot;
  title: string;
  eyebrow?: string;
  children: ReactNode;
  reverse?: boolean;
  aspect?: string;
}) {
  const effectiveAspect = slot.orientation === 'landscape' && aspect === 'aspect-[4/5]' ? 'aspect-[4/3]' : aspect;

  return (
    <section className="py-16 md:py-24">
      <div
        className={`container-luxe grid items-center gap-12 md:gap-16 lg:grid-cols-2 ${
          reverse ? 'lg:[&>*:first-child]:order-2' : ''
        }`}
      >
        <div>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <SplitHeading
            as="h2"
            text={title}
            className="mb-6 font-display text-3xl font-light text-charcoal-900 sm:text-4xl md:text-5xl"
          />
          <div className="space-y-4 font-body text-sm font-light leading-relaxed text-charcoal-700 md:text-base">
            {children}
          </div>
        </div>
        <Reveal variant="mask" duration={1.1}>
          <PlaceholderImage slot={slot} className={`${effectiveAspect} w-full`} parallax />
        </Reveal>
      </div>
    </section>
  );
}
