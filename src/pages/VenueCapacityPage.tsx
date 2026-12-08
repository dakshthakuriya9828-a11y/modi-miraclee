import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, ArrowRight } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { PageHero, Eyebrow } from '@/components/Sections';
import Reveal, { SplitHeading, AnimatedCounter } from '@/components/Reveal';
import PlaceholderImage from '@/components/PlaceholderImage';
import { images, businessFacts } from '@/config/site';

const layouts = [
  {
    id: 'floating-grand',
    name: 'Full Estate Wedding Reception (Sitting + Standing)',
    guests: 'Up to ~5,000 Guests',
    zone: 'Banquet Hall + Wedding Garden + Forecourt',
    desc: 'Utilises the entire property footprint with simultaneous dining zones, open-air floating reception clusters, lounge sofas indoors, and grand stage visibility.',
    slot: images.gardenNight,
  },
  {
    id: 'banquet-seated',
    name: 'Banquet Hall Formal Dining & Sangeet',
    guests: 'Indoor Seated & Lounge Format',
    zone: 'Grand Banquet Hall',
    desc: 'Round-table dining clusters, velvet sofa rows, or theatre seating facing the main chandelier stage. Ideal when climate-controlled indoor elegance is preferred.',
    slot: images.ballroomPillars,
  },
  {
    id: 'garden-mandap',
    name: 'Open-Air Mandap & Lawn Ceremony',
    guests: 'Large Outdoor Ceremony & Buffet Flow',
    zone: 'Wedding Garden',
    desc: 'Dedicated floral aisle leading to the mandap podium, flanked by guest seating and separate buffet/live-counter zones across the lawn.',
    slot: images.gardenEvening,
  },
];

export default function VenueCapacityPage() {
  const [selected, setSelected] = useState(layouts[0]);

  return (
    <PageShell
      title="Venue Capacity & Layout | Modi Miracle Resort, Jaipur"
      description="Venue capacity and layout guide for Modi Miracle Resort, Jaipur — hosting approximately 5,000 guests across sitting and standing arrangements."
    >
      <PageHero
        slot={images.capacityHero}
        eyebrow="Capacity & Spatial Flow"
        title="Venue Capacity & Layout"
        subtitle="Engineered to host approximately 5,000 guests across sitting and standing arrangements with graceful movement."
      />

      <section className="bg-charcoal-950 py-16 text-ivory-100">
        <div className="container-luxe grid gap-8 md:grid-cols-3">
          <div>
            <p className="eyebrow !text-champagne-400">Estate Scale</p>
            <p className="mt-2 font-display text-5xl font-light text-ivory-100">
              <AnimatedCounter value={5000} suffix="+" />
            </p>
            <p className="mt-2 font-body text-xs font-light text-ivory-100/70">
              Approximate combined guest capacity (sitting &amp; standing).
            </p>
          </div>
          <div>
            <p className="eyebrow !text-champagne-400">Core Celebration Zones</p>
            <p className="mt-2 font-display text-5xl font-light text-ivory-100">2 Stages</p>
            <p className="mt-2 font-body text-xs font-light text-ivory-100/70">
              Grand Indoor Banquet Hall + Expansive Open-Air Wedding Garden.
            </p>
          </div>
          <div>
            <p className="eyebrow !text-champagne-400">Ground Washrooms</p>
            <p className="mt-2 font-display text-5xl font-light text-ivory-100">3 Units</p>
            <p className="mt-2 font-body text-xs font-light text-ivory-100/70">
              Three outdoor washrooms positioned for guest convenience.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Layout Explorer */}
      <section className="py-20 md:py-28">
        <div className="container-luxe">
          <div className="mb-12 max-w-2xl">
            <Eyebrow>Interactive Layout Planner</Eyebrow>
            <SplitHeading
              as="h2"
              text="Explore seating & event flow configurations"
              className="font-display text-4xl font-light text-charcoal-900 md:text-5xl"
            />
            <p className="mt-4 font-body text-sm font-light text-charcoal-700">
              Select a format below to preview how the Banquet Hall and Wedding
              Garden coordinate for your guest count. Exact floor plans are
              confirmed with our team during your site visit.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div className="space-y-4">
              {layouts.map((l) => {
                const active = selected.id === l.id;
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setSelected(l)}
                    className={`w-full border p-6 text-left transition-all duration-300 ${
                      active
                        ? 'border-champagne-600 bg-charcoal-950 text-ivory-100 shadow-lg'
                        : 'border-charcoal-900/15 bg-ivory-50 text-charcoal-900 hover:border-champagne-600/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-body text-[10px] uppercase tracking-widest2 text-champagne-500">
                        {l.zone}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-body text-xs text-champagne-400">
                        <Users className="h-3.5 w-3.5" /> {l.guests}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-medium">{l.name}</h3>
                    <p
                      className={`mt-2 font-body text-sm font-light leading-relaxed ${
                        active ? 'text-ivory-100/75' : 'text-charcoal-700'
                      }`}
                    >
                      {l.desc}
                    </p>
                  </button>
                );
              })}

              <Reveal className="border border-champagne-600/30 bg-beige-100 p-5 text-xs leading-relaxed text-charcoal-700">
                <strong className="font-medium text-charcoal-900">Planning Note:</strong>{' '}
                {businessFacts.capacityDetail} Please confirm your exact seating
                chart, stage footprint, and buffet layout directly with Modi
                Miracle Resort.
              </Reveal>
            </div>

            <div className="border border-charcoal-900/10 bg-ivory-50 p-4">
              <PlaceholderImage slot={selected.slot} className="aspect-[4/3] w-full" />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-2 pb-2">
                <div>
                  <p className="font-body text-[10px] uppercase tracking-widest2 text-champagne-700">
                    {selected.zone}
                  </p>
                  <p className="font-display text-2xl text-charcoal-900">{selected.name}</p>
                </div>
                <Link to="/enquiry" className="btn-solid">
                  Confirm Layout <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
