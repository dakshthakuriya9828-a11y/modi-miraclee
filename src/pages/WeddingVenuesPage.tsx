import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { PageHero, Eyebrow } from '@/components/Sections';
import Reveal, { SplitHeading } from '@/components/Reveal';
import PlaceholderImage from '@/components/PlaceholderImage';
import TiltCard from '@/components/TiltCard';
import { images, businessFacts } from '@/config/site';

export default function WeddingVenuesPage() {
  return (
    <PageShell
      title="Wedding Venues | Banquet Hall & Wedding Garden | Modi Miracle Resort"
      description="Explore the indoor Banquet Hall and expansive open-air Wedding Garden at Modi Miracle Resort, Jaipur — accommodating up to approximately 5,000 guests."
    >
      <PageHero
        slot={images.venuesHero}
        eyebrow="Wedding Venues"
        title="Spaces Designed for Grand Indian Celebrations"
        subtitle="Choose the chandelier-lit Banquet Hall, the open-air Wedding Garden, or unite both across one or three unforgettable days."
      />

      <section className="py-20 md:py-28">
        <div className="container-luxe">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Eyebrow>Two Signature Venues</Eyebrow>
            <SplitHeading
              as="h2"
              text="Indoor majesty meets open-air grandeur"
              className="mx-auto font-display text-4xl font-light text-charcoal-900 md:text-5xl"
            />
            <p className="mt-4 font-body text-sm font-light leading-relaxed text-charcoal-700 md:text-base">
              Across sitting and standing arrangements, Modi Miracle Resort
              welcomes approximately 5,000 guests. Explore each venue below.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            {/* Banquet Hall Card */}
            <TiltCard className="border border-charcoal-900/15 bg-ivory-50 p-6 md:p-8">
              <PlaceholderImage slot={images.ballroomHero} className="aspect-[16/10] w-full" />
              <div className="mt-6 flex items-baseline justify-between gap-4 border-b border-charcoal-900/10 pb-4">
                <div>
                  <p className="eyebrow">Indoor Venue</p>
                  <h3 className="mt-1 font-display text-3xl font-normal text-charcoal-900">
                    Banquet Hall
                  </h3>
                </div>
                <div className="text-right">
                  <span className="block font-body text-[10px] uppercase tracking-widest2 text-charcoal-700">
                    Hall Only
                  </span>
                  <span className="font-display text-2xl text-champagne-700">₹99,000</span>
                </div>
              </div>
              <p className="mt-4 font-body text-sm font-light leading-relaxed text-charcoal-700">
                A richly appointed indoor hall featuring cascading crystal
                chandeliers, recessed coffered ceilings, decorative architectural
                pillars, and flexible layouts for sangeets, engagements,
                dinners, and receptions.
              </p>
              <ul className="mt-5 space-y-2 text-sm font-light text-charcoal-800">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-champagne-600" /> Round-table banquet, sofa lounge &amp; theatre seating
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-champagne-600" /> Climate-controlled comfort for afternoon &amp; evening events
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-champagne-600" /> Seamless access to pre-function illuminated foyer
                </li>
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/venues/banquet-hall" className="btn-solid">
                  View Banquet Hall <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/enquiry" className="btn-luxe-dark">
                  Book Hall
                </Link>
              </div>
            </TiltCard>

            {/* Wedding Garden Card */}
            <TiltCard className="border border-charcoal-900/15 bg-ivory-50 p-6 md:p-8">
              <PlaceholderImage slot={images.gardenHero} className="aspect-[16/10] w-full" />
              <div className="mt-6 flex items-baseline justify-between gap-4 border-b border-charcoal-900/10 pb-4">
                <div>
                  <p className="eyebrow">Open-Air Venue</p>
                  <h3 className="mt-1 font-display text-3xl font-normal text-charcoal-900">
                    Wedding Garden
                  </h3>
                </div>
                <div className="text-right">
                  <span className="block font-body text-[10px] uppercase tracking-widest2 text-charcoal-700">
                    Garden Only
                  </span>
                  <span className="font-display text-2xl text-champagne-700">Approx. ₹1,50,000</span>
                </div>
              </div>
              <p className="mt-4 font-body text-sm font-light leading-relaxed text-charcoal-700">
                Expansive landscaped turf framed by palm silhouettes, topiary
                gardens, stone forecourt, and architectural colonnades — built
                for grand baraats, open-air mandaps, and 5,000-guest receptions.
              </p>
              <ul className="mt-5 space-y-2 text-sm font-light text-charcoal-800">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-champagne-600" /> Wide forecourt for royal baraats, raths &amp; sparkler entries
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-champagne-600" /> Ideal for Haldi, Mehendi, evening Pheras &amp; starlit dining
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-champagne-600" /> Three outdoor washrooms situated on the grounds
                </li>
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/venues/wedding-garden" className="btn-solid">
                  View Wedding Garden <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/enquiry" className="btn-luxe-dark">
                  Book Garden
                </Link>
              </div>
            </TiltCard>
          </div>

          {/* Combined Package Callout */}
          <Reveal className="mt-12 border border-champagne-500/40 bg-charcoal-950 p-8 text-ivory-100 md:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
              <div>
                <p className="eyebrow !text-champagne-400">Combined Venue Advantage</p>
                <h3 className="mt-2 font-display text-3xl font-light md:text-4xl">
                  Book both spaces together — 1-Day (~₹1,50,000) or 3-Day (~₹6,00,000)
                </h3>
                <p className="mt-3 font-body text-sm font-light leading-relaxed text-ivory-100/75">
                  {businessFacts.pricingDisclaimer}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <Link to="/wedding-packages" className="btn-luxe">
                  View Packages <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/venue-capacity"
                  className="inline-flex items-center justify-center border border-ivory-100/25 px-6 py-3.5 font-body text-[11px] uppercase tracking-widest2 text-ivory-100 hover:border-champagne-400"
                >
                  Capacity &amp; Layout
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
