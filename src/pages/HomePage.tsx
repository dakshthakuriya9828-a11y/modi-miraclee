import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, ChevronDown, Phone, Sparkles, Check, Info } from 'lucide-react';
import Reveal, { SplitHeading, StaggerGroup, AnimatedCounter } from '@/components/Reveal';
import PlaceholderImage from '@/components/PlaceholderImage';
import TiltCard from '@/components/TiltCard';
import { Eyebrow, CtaBand, FeatureRow } from '@/components/Sections';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { site, images, businessFacts } from '@/config/site';

const horizontalReel = [
  { slot: images.ballroomDecor, tag: 'Banquet Stage', caption: 'Sculptural lotus-petal lighting & floral stage' },
  { slot: images.storyHero, tag: 'Grand Foyer', caption: 'Illuminated coffered portico & saffron drapes' },
  { slot: images.gardenNight, tag: 'Wedding Garden', caption: 'Open-air lawn under thousands of warm fairy lights' },
  { slot: images.destinationHero, tag: 'Evening Colonnade', caption: 'Palm-lined courtyard illuminated after dusk' },
  { slot: images.gardenSunset, tag: 'Mandap & Runway', caption: 'Sunset rose cascade & crystal chandeliers' },
  { slot: images.experiencesHero, tag: 'Entrance Tunnel', caption: 'Chandelier & fairy-light arrival promenade' },
  { slot: images.destinationAisle, tag: 'Twilight Aisle', caption: 'Candlelit mirror walkway beneath tree canopies' },
];

export default function HomePage() {
  const reelWrapRef = useRef<HTMLElement>(null);
  const reelTrackRef = useRef<HTMLDivElement>(null);

  // ScrollTrigger wraps the pinned section. Revert it before React removes the
  // homepage DOM during client-side navigation.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const wrap = reelWrapRef.current;
    const track = reelTrackRef.current;
    if (!wrap || !track) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const distance = () => Math.max(0, track.scrollWidth - wrap.clientWidth + 96);
      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top top+=40',
          end: () => `+=${Math.max(900, distance())}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      <Helmet>
        <title>Modi Miracle Resort | Ultra-Luxury Indian Wedding Destination, Jaipur</title>
        <meta
          name="description"
          content="Modi Miracle Resort in Jaipur — Grand Banquet Hall, expansive Wedding Garden, and capacity for approximately 5,000 guests for weddings, destination celebrations, and corporate events."
        />
      </Helmet>

      {/* 1. FULL-SCREEN CINEMATIC HERO */}
      <section className="relative flex min-h-screen items-end overflow-hidden bg-charcoal-950">
        <div className="absolute inset-0">
          <img
            src={images.heroHome.image}
            alt={images.heroHome.label}
            className="h-full w-full object-cover animate-slowZoom"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/50 to-charcoal-950/40" />

        <div className="container-luxe relative z-10 pb-20 pt-32 text-center md:pb-24">
          <Reveal variant="fade">
            <div className="mb-5 inline-flex items-center gap-2.5 border border-champagne-400/35 bg-charcoal-950/60 px-4 py-1.5 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-champagne-400" />
              <span className="font-body text-[10px] uppercase tracking-widest2 text-champagne-300">
                Jaipur · Rajasthan · Up to 5,000 Guests
              </span>
            </div>
          </Reveal>

          <SplitHeading
            text="Modi Miracle Resort"
            className="mx-auto font-display text-5xl font-light tracking-wide text-ivory-100 sm:text-6xl md:text-8xl"
          />

          <Reveal delay={0.3} variant="fade">
            <p className="mx-auto mt-5 max-w-2xl font-body text-sm font-light leading-relaxed text-ivory-100/85 md:text-base">
              An extraordinary Jaipur celebration destination uniting a chandelier-lit
              Banquet Hall and an expansive Wedding Garden — designed to host
              approximately 5,000 guests in unforgettable grandeur.
            </p>
          </Reveal>

          <Reveal delay={0.45} variant="fade">
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/enquiry" className="btn-luxe">
                Plan Your Wedding <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/wedding-venues"
                className="inline-flex items-center justify-center gap-2 border border-ivory-100/30 bg-charcoal-950/45 px-7 py-3.5 font-body text-[11px] uppercase tracking-widest2 text-ivory-100 backdrop-blur-sm transition-colors duration-300 hover:border-champagne-400 hover:text-champagne-400"
              >
                Explore Venues
              </Link>
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-3 font-body text-xs tracking-wider text-champagne-300 transition-colors hover:text-ivory-100"
              >
                <Phone className="h-3.5 w-3.5" /> {site.phone}
              </a>
            </div>
          </Reveal>
        </div>

        <a
          href="#resort-overview"
          aria-label="Scroll down"
          className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 animate-bounce text-champagne-400/85"
        >
          <ChevronDown className="h-5 w-5" />
        </a>
      </section>

      {/* 2. SCALE & PRICING OVERVIEW STRIP */}
      <section id="resort-overview" className="border-b border-charcoal-900/10 bg-charcoal-950 py-14 text-ivory-100">
        <div className="container-luxe grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-l border-champagne-500/40 pl-5">
            <p className="font-body text-[10px] uppercase tracking-widest2 text-champagne-400">Total Capacity</p>
            <p className="mt-2 font-display text-4xl font-light text-ivory-100">
              <AnimatedCounter value={5000} suffix="+" />
            </p>
            <p className="mt-1 font-body text-xs font-light text-ivory-100/65">
              Approx. sitting &amp; standing guests
            </p>
          </div>
          <div className="border-l border-champagne-500/40 pl-5">
            <p className="font-body text-[10px] uppercase tracking-widest2 text-champagne-400">Banquet Hall Only</p>
            <p className="mt-2 font-display text-4xl font-light text-ivory-100">
              <AnimatedCounter value={99000} prefix="₹" />
            </p>
            <p className="mt-1 font-body text-xs font-light text-ivory-100/65">
              Indicative tariff — confirm with resort
            </p>
          </div>
          <div className="border-l border-champagne-500/40 pl-5">
            <p className="font-body text-[10px] uppercase tracking-widest2 text-champagne-400">Garden / 1-Day Both</p>
            <p className="mt-2 font-display text-4xl font-light text-ivory-100">
              ₹1,50,000
            </p>
            <p className="mt-1 font-body text-xs font-light text-ivory-100/65">
              Approx. Garden only or 1-day Hall + Garden
            </p>
          </div>
          <div className="border-l border-champagne-500/40 pl-5">
            <p className="font-body text-[10px] uppercase tracking-widest2 text-champagne-400">3-Day Destination</p>
            <p className="mt-2 font-display text-4xl font-light text-ivory-100">
              ₹6,00,000
            </p>
            <p className="mt-1 font-body text-xs font-light text-ivory-100/65">
              Approx. 3-day destination celebration
            </p>
          </div>
        </div>
      </section>

      {/* 3. ABOUT STORY */}
      <section className="py-20 md:py-28">
        <div className="container-luxe grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Eyebrow>The Destination</Eyebrow>
            <SplitHeading
              as="h2"
              text="One regal address for every wedding ritual"
              className="mb-6 font-display text-4xl font-light text-charcoal-900 md:text-5xl"
            />
            <Reveal delay={0.15}>
              <p className="mb-4 font-body text-sm font-light leading-relaxed text-charcoal-700 md:text-base">
                Set in Jaipur, Modi Miracle Resort pairs warm stone architecture
                and geometric jali portals with a monumental indoor Banquet Hall
                and an expansive landscaped Wedding Garden. Whether you host an
                intimate ceremony or a 5,000-guest celebration, your entire
                family gathers inside one cohesive estate.
              </p>
              <p className="mb-7 font-body text-sm font-light leading-relaxed text-charcoal-700 md:text-base">
                Every venue space is crafted to photograph effortlessly from
                morning haldi sunlight to chandelier-lit midnight receptions.
              </p>
            </Reveal>
            <Reveal delay={0.25} className="flex flex-wrap gap-6">
              <Link to="/about" className="btn-solid">
                About the Resort <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/our-story"
                className="inline-flex items-center gap-2 font-body text-xs uppercase tracking-widest2 text-champagne-700 hover:text-charcoal-950"
              >
                Read Our Story <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <Reveal variant="mask" duration={1.1}>
            <PlaceholderImage slot={images.aboutStory} className="aspect-[4/5] w-full" parallax />
          </Reveal>
        </div>
      </section>

      {/* 4. INTERACTIVE 3D VENUE SHOWCASE */}
      <section className="bg-charcoal-950 py-20 md:py-28">
        <div className="container-luxe">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow light>Signature Spaces</Eyebrow>
              <SplitHeading
                as="h2"
                text="Two monumental stages, endless ways to celebrate"
                className="max-w-2xl font-display text-4xl font-light text-ivory-100 md:text-5xl"
              />
            </div>
            <Link
              to="/wedding-venues"
              className="group inline-flex items-center gap-3 font-body text-xs uppercase tracking-widest2 text-champagne-400"
            >
              Compare All Venues
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>

          <StaggerGroup className="grid gap-8 md:grid-cols-3">
            {[
              {
                slot: images.ballroomHero,
                name: 'Grand Banquet Hall',
                price: '₹99,000 Only',
                desc: 'Crystal chandeliers, coffered ceiling, plush lounge sofas, and grand banquet dining or sangeet stage layouts.',
                to: '/venues/banquet-hall',
              },
              {
                slot: images.gardenHero,
                name: 'Wedding Garden',
                price: 'Approx. ₹1,50,000',
                desc: 'Lush open-air wedding lawn framed by topiary palms and colonnades for grand baraat entries and starlit mandaps.',
                to: '/venues/wedding-garden',
              },
              {
                slot: images.venuesHero,
                name: 'Hall + Garden Packages',
                price: '1-Day ~₹1,50,000 · 3-Day ~₹6,00,000',
                desc: 'Combine indoor comfort with open-air spectacle for one unforgettable day or a three-day destination wedding.',
                to: '/wedding-packages',
              },
            ].map((v) => (
              <TiltCard key={v.name} className="group border border-champagne-500/20 bg-charcoal-900/70">
                <Link to={v.to} className="block p-5">
                  <div className="overflow-hidden">
                    <PlaceholderImage
                      slot={v.slot}
                      className="aspect-[4/3] w-full transition-transform duration-700 ease-luxe group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-5 font-body text-[10px] uppercase tracking-widest2 text-champagne-400">
                    {v.price}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-ivory-100 transition-colors group-hover:text-champagne-300">
                    {v.name}
                  </h3>
                  <p className="mt-2 font-body text-sm font-light leading-relaxed text-ivory-100/65">
                    {v.desc}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 font-body text-[11px] uppercase tracking-widest2 text-champagne-400">
                    Explore Space <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </TiltCard>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 5. GSAP PINNED HORIZONTAL EDITORIAL GALLERY */}
      <section ref={reelWrapRef} className="overflow-hidden bg-beige-100 py-20 md:py-24">
        <div className="container-luxe mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Eyebrow>Visual Storytelling</Eyebrow>
            <h2 className="font-display text-4xl font-light text-charcoal-900 md:text-5xl">
              Walk through the celebration grounds
            </h2>
          </div>
          <Link to="/gallery" className="btn-luxe-dark self-start md:self-auto">
            View All 26 Photographs <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div
          ref={reelTrackRef}
          className="flex gap-6 overflow-x-auto px-5 pb-4 lg:overflow-visible lg:px-16"
        >
          {horizontalReel.map((item, i) => (
            <Link
              key={item.slot.id}
              to="/gallery"
              className="group w-[78vw] shrink-0 sm:w-[46vw] lg:w-[34vw]"
            >
              <div className="overflow-hidden border border-charcoal-900/10 bg-charcoal-950">
                <PlaceholderImage
                  slot={item.slot}
                  className="aspect-[4/5] w-full transition-transform duration-700 ease-luxe group-hover:scale-105"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-4">
                <span className="font-body text-[10px] uppercase tracking-widest2 text-champagne-700">
                  0{i + 1} · {item.tag}
                </span>
              </div>
              <p className="mt-1 font-display text-xl text-charcoal-900">{item.caption}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. EVERY RITUAL STAGED */}
      <section className="py-20 md:py-28">
        <div className="container-luxe grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="grid grid-cols-2 gap-4">
            <Reveal variant="mask">
              <PlaceholderImage slot={images.celebrationsHero} className="aspect-[3/4] w-full" />
            </Reveal>
            <Reveal variant="mask" delay={0.15} className="mt-8">
              <PlaceholderImage slot={images.decorHaldi} className="aspect-[3/4] w-full" />
            </Reveal>
          </div>
          <div>
            <Eyebrow>Indian Wedding Rituals</Eyebrow>
            <SplitHeading
              as="h2"
              text="From joyful morning haldi to grand midnight pheras"
              className="mb-6 font-display text-4xl font-light text-charcoal-900 md:text-5xl"
            />
            <div className="border-t border-charcoal-900/10">
              <FeatureRow index="01" title="Haldi & Mehendi on the Lawn">
                Vibrant marigold drapery, sunlit open turf, and relaxed folk gatherings in the Wedding Garden.
              </FeatureRow>
              <FeatureRow index="02" title="Baraat & Sparkler Welcome">
                Wide stone forecourt and crimson velvet floral gateways built for grand horse, rath, and dhol entries.
              </FeatureRow>
              <FeatureRow index="03" title="Sangeet, Pheras & Reception">
                Transition effortlessly between the Banquet Hall chandeliers and the starlit garden mandap.
              </FeatureRow>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/weddings" className="btn-solid">
                Explore Wedding Celebrations <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/decor-ambience" className="btn-luxe-dark">
                Decor &amp; Ambience
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TRANSPARENT PACKAGES & FACILITIES */}
      <section className="bg-ivory-200/70 py-20 md:py-28">
        <div className="container-luxe">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <Eyebrow>Transparent Pricing &amp; Packages</Eyebrow>
            <SplitHeading
              as="h2"
              text="Clear indicative tariffs, tailored with you"
              className="font-display text-4xl font-light text-charcoal-900 md:text-5xl"
            />
          </div>

          <StaggerGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {businessFacts.packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col border p-6 md:p-7 ${
                  'featured' in pkg && pkg.featured
                    ? 'border-champagne-500 bg-charcoal-950 text-ivory-100'
                    : 'border-charcoal-900/15 bg-ivory-50 text-charcoal-900'
                }`}
              >
                <p className="font-body text-[10px] uppercase tracking-widest2 text-champagne-500">
                  {pkg.duration}
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium">{pkg.name}</h3>
                <p className="mt-3 font-display text-3xl text-champagne-500">{pkg.price}</p>
                <ul className="mt-5 flex-1 space-y-2.5 text-xs font-light opacity-85">
                  {pkg.highlights.slice(0, 3).map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-500" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/enquiry"
                  className={`mt-6 inline-flex items-center justify-center gap-2 border px-4 py-2.5 font-body text-[10px] uppercase tracking-widest2 transition-colors ${
                    'featured' in pkg && pkg.featured
                      ? 'border-champagne-400 text-champagne-300 hover:bg-champagne-500 hover:text-charcoal-950'
                      : 'border-charcoal-900/30 text-charcoal-900 hover:bg-charcoal-900 hover:text-ivory-100'
                  }`}
                >
                  Enquire Now <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </StaggerGroup>

          <Reveal className="mt-10 flex flex-col items-start justify-between gap-4 border border-champagne-600/35 bg-ivory-50 p-6 md:flex-row md:items-center">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-champagne-600" />
              <div className="font-body text-xs leading-relaxed text-charcoal-700 md:text-sm">
                <strong className="font-medium text-charcoal-900">Property Facilities Disclosure:</strong>{' '}
                Three outdoor washrooms are available on the grounds, and there is no separate makeup room.{' '}
                {businessFacts.pricingDisclaimer}
              </div>
            </div>
            <Link to="/amenities" className="shrink-0 font-body text-xs uppercase tracking-widest2 text-champagne-700 hover:underline">
              Amenities Details →
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
