import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { PageHero, SplitSection, FeatureRow, Eyebrow } from '@/components/Sections';
import Reveal, { SplitHeading } from '@/components/Reveal';
import PlaceholderImage from '@/components/PlaceholderImage';
import { images, businessFacts } from '@/config/site';

const specs = [
  { k: 'Venue Type', v: 'Grand indoor air-conditioned Banquet Hall' },
  { k: 'Banquet Hall Only Tariff', v: '₹99,000 (indicative — confirm exact dates & inclusions with resort)' },
  { k: '1-Day Combined Package', v: 'Approximately ₹1,50,000 (includes Banquet Hall + Wedding Garden)' },
  { k: 'Estate Total Capacity', v: businessFacts.capacityDetail },
  { k: 'Seating Configurations', v: 'Round-table dining, plush sofa lounges, theatre-style sangeet & ceremonial rows' },
  { k: 'Makeup Room Disclosure', v: businessFacts.facilities.makeupRoom },
];

export default function VenueBallroomPage() {
  return (
    <PageShell
      title="Banquet Hall | Modi Miracle Resort, Jaipur"
      description="The Grand Banquet Hall at Modi Miracle Resort, Jaipur — crystal chandeliers, lotus-lit stage styling, banquet dining & sangeet seating starting at ₹99,000."
    >
      <PageHero
        slot={images.ballroomHero}
        eyebrow="Indoor Signature Venue · ₹99,000 Only"
        title="The Grand Banquet Hall"
        subtitle="Crystal chandeliers, coffered architectural ceilings, and versatile stage setups crafted for receptions, sangeets, and milestone galas."
      />

      <SplitSection
        slot={images.ballroomDecor}
        eyebrow="Inside the Hall"
        title="A canvas built for dramatic lighting & stagecraft"
      >
        <p>
          Step inside the Banquet Hall and the mood shifts into rich evening
          theatricality: multi-tiered crystal chandeliers suspended from
          recessed gold-accented coffers, ornate wall panelling, and generous
          unobstructed floor space for stage performances and formal dining.
        </p>
        <p>
          Whether styled with teal velvet backdrops and illuminated lotus petals
          for a reception or arranged with golden chair bows and round-table
          banquet dining, the hall adapts effortlessly to your planner&apos;s vision.
        </p>
        <div className="pt-2">
          <Link to="/enquiry" className="btn-solid">
            Enquire for Banquet Hall <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </SplitSection>

      <section className="bg-charcoal-950 py-20 text-ivory-100 md:py-24">
        <div className="container-luxe grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="grid grid-cols-2 gap-4">
            <Reveal variant="mask">
              <PlaceholderImage slot={images.ballroomDining} className="aspect-[3/4] w-full" />
            </Reveal>
            <Reveal variant="mask" delay={0.15} className="mt-8">
              <PlaceholderImage slot={images.ballroomPillars} className="aspect-[3/4] w-full" />
            </Reveal>
          </div>
          <div>
            <Eyebrow light>Configurations &amp; Events</Eyebrow>
            <SplitHeading
              as="h2"
              text="Every celebration layout under one roof"
              className="mb-6 font-display text-4xl font-light text-ivory-100 md:text-5xl"
            />
            <div className="border-t border-ivory-100/15 [&_h3]:text-ivory-100 [&_p]:text-ivory-100/65 [&_.border-t]:border-ivory-100/15">
              <FeatureRow index="01" title="Sangeet & Musical Nights">
                Theatre-style guest seating with central red-carpet aisle facing
                wide LED and truss-ready performance stages.
              </FeatureRow>
              <FeatureRow index="02" title="Grand Wedding Receptions">
                Plush lounge sofas paired with formal round dining tables and
                floral centerpieces beneath glowing chandeliers.
              </FeatureRow>
              <FeatureRow index="03" title="Corporate Summits & Galas">
                Climate-controlled indoor hall suited for keynotes, dealer meets,
                award ceremonies, and formal banquets.
              </FeatureRow>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-luxe max-w-4xl">
          <Eyebrow>Verified Specifications</Eyebrow>
          <SplitHeading
            as="h2"
            text="Banquet Hall at a glance"
            className="mb-8 font-display text-3xl font-light text-charcoal-900 md:text-4xl"
          />
          <dl>
            {specs.map((s) => (
              <Reveal
                key={s.k}
                className="flex flex-col gap-1 border-t border-charcoal-900/10 py-5 sm:flex-row sm:gap-10"
              >
                <dt className="w-56 shrink-0 font-body text-[11px] uppercase tracking-widest2 text-champagne-700">
                  {s.k}
                </dt>
                <dd className="font-body text-sm font-light text-charcoal-900">{s.v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
    </PageShell>
  );
}
