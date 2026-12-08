import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Users, Sparkles } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { PageHero, SplitSection, FeatureRow, Eyebrow } from '@/components/Sections';
import Reveal, { SplitHeading } from '@/components/Reveal';
import PlaceholderImage from '@/components/PlaceholderImage';
import { images, businessFacts } from '@/config/site';

export default function DestinationPage() {
  return (
    <PageShell
      title="Destination Weddings in Jaipur | Modi Miracle Resort"
      description="Host a multi-day destination wedding in Jaipur at Modi Miracle Resort — three-day destination wedding package approximately ₹6,00,000 for up to 5,000 guests."
    >
      <PageHero
        slot={images.destinationHero}
        eyebrow="Destination Weddings · Jaipur"
        title="Three Days of Royal Celebration"
        subtitle="Gather families from across India and abroad in Jaipur — with a three-day destination wedding package starting around ₹6,00,000."
      />

      <SplitSection
        slot={images.destinationAisle}
        eyebrow="Jaipur Destination"
        title="One grand estate for every multi-day ritual"
      >
        <p>
          Jaipur remains one of India&apos;s most cherished destination wedding
          cities, celebrated for its winter sunshine, heritage atmosphere, and
          easy air and rail connectivity. At Modi Miracle Resort, your multi-day
          itinerary unfolds across one cohesive venue complex.
        </p>
        <p>
          With our Three-Day Destination Wedding Package (approximately
          ₹6,00,000, to be confirmed with the resort), families enjoy dedicated
          access across both the Banquet Hall and the open-air Wedding Garden.
        </p>
        <div className="pt-2 flex flex-wrap gap-4">
          <Link to="/wedding-packages" className="btn-solid">
            View 3-Day Package <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/amenities" className="btn-luxe-dark">
            Facilities Disclosure
          </Link>
        </div>
      </SplitSection>

      <section className="bg-charcoal-950 py-20 text-ivory-100 md:py-24">
        <div className="container-luxe grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="mask">
            <PlaceholderImage slot={images.gardenEvening} className="aspect-[4/5] w-full" parallax />
          </Reveal>
          <div>
            <Eyebrow light>Three-Day Flow</Eyebrow>
            <SplitHeading
              as="h2"
              text="A suggested 3-day destination itinerary"
              className="mb-6 font-display text-4xl font-light text-ivory-100 md:text-5xl"
            />
            <div className="border-t border-ivory-100/15 [&_h3]:text-ivory-100 [&_p]:text-ivory-100/65 [&_.border-t]:border-ivory-100/15">
              <FeatureRow index="Day 1" title="Welcome, Mehendi & Sangeet">
                Greet outstation guests on the sunlit Wedding Garden by afternoon,
                then move indoors to the Banquet Hall for an electrifying Sangeet night.
              </FeatureRow>
              <FeatureRow index="Day 2" title="Haldi, Baraat & Pheras">
                Festive marigold morning rituals followed by a dramatic rath and
                sparkler baraat through the forecourt and evening pheras under the stars.
              </FeatureRow>
              <FeatureRow index="Day 3" title="Grand Reception & Farewell">
                Host a monumental reception for up to approximately 5,000 guests
                spanning both Banquet Hall and Wedding Garden.
              </FeatureRow>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-luxe grid gap-8 md:grid-cols-3">
          <Reveal className="border border-charcoal-900/10 bg-ivory-50 p-7">
            <CalendarDays className="h-6 w-6 text-champagne-600" />
            <h3 className="mt-4 font-display text-2xl text-charcoal-900">Approx. ₹6,00,000</h3>
            <p className="mt-2 font-body text-sm font-light text-charcoal-700">
              Indicative 3-day destination wedding package tariff. Final dates,
              timings, and custom arrangements must be confirmed directly with the resort.
            </p>
          </Reveal>
          <Reveal className="border border-charcoal-900/10 bg-ivory-50 p-7">
            <Users className="h-6 w-6 text-champagne-600" />
            <h3 className="mt-4 font-display text-2xl text-charcoal-900">~5,000 Guest Scale</h3>
            <p className="mt-2 font-body text-sm font-light text-charcoal-700">
              {businessFacts.capacityDetail} Ideal for large destination weddings
              and combined family receptions.
            </p>
          </Reveal>
          <Reveal className="border border-charcoal-900/10 bg-ivory-50 p-7">
            <Sparkles className="h-6 w-6 text-champagne-600" />
            <h3 className="mt-4 font-display text-2xl text-charcoal-900">Important Planning Note</h3>
            <p className="mt-2 font-body text-sm font-light text-charcoal-700">
              {businessFacts.facilities.washrooms}{' '}
              {businessFacts.facilities.makeupRoom}
            </p>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
