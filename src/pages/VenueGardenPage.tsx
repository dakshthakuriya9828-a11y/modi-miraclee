import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { PageHero, SplitSection, FeatureRow, Eyebrow } from '@/components/Sections';
import Reveal, { SplitHeading } from '@/components/Reveal';
import PlaceholderImage from '@/components/PlaceholderImage';
import { images, businessFacts } from '@/config/site';

const specs = [
  { k: 'Venue Type', v: 'Expansive open-air landscaped Wedding Garden' },
  { k: 'Wedding Garden Only', v: 'Approximately ₹1,50,000 (confirm exact dates & arrangements with resort)' },
  { k: '1-Day Combined Package', v: 'Approximately ₹1,50,000 (includes both Wedding Garden + Banquet Hall)' },
  { k: 'Estate Total Capacity', v: businessFacts.capacityDetail },
  { k: 'Outdoor Washrooms', v: businessFacts.facilities.washrooms },
  { k: 'Makeup Room Note', v: businessFacts.facilities.makeupRoom },
];

export default function VenueGardenPage() {
  return (
    <PageShell
      title="Wedding Garden | Open-Air Wedding Lawn | Modi Miracle Resort, Jaipur"
      description="The open-air Wedding Garden at Modi Miracle Resort, Jaipur — expansive manicured lawns for grand baraats, mandaps, and receptions up to 5,000 guests."
    >
      <PageHero
        slot={images.gardenHero}
        eyebrow="Open-Air Signature Venue · Approx. ₹1,50,000"
        title="The Wedding Garden"
        subtitle="Sunlit manicured lawns by morning, fairy-light fairytale grounds after sunset — built for Jaipur's grandest outdoor ceremonies."
      />

      <SplitSection
        slot={images.gardenDay}
        eyebrow="Daylight to Starlight"
        title="An open sky ready for every sacred ritual"
      >
        <p>
          Surrounded by sculpted topiary palms, stone colonnades, and wide
          procession pathways, the Wedding Garden transforms effortlessly from a
          sun-drenched Haldi &amp; Mehendi carnival to an atmospheric night
          mandap glowing beneath hundreds of warm string lights and lanterns.
        </p>
        <p>
          Its expansive footprint allows generous spacing between the royal
          mandap stage, dining pavilions, live culinary counters, and baraat
          dancing zones — accommodating grand gatherings comfortably.
        </p>
        <div className="pt-2">
          <Link to="/enquiry" className="btn-solid">
            Enquire for Wedding Garden <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </SplitSection>

      <section className="bg-charcoal-950 py-20 text-ivory-100 md:py-24">
        <div className="container-luxe grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="grid grid-cols-2 gap-4">
            <Reveal variant="mask">
              <PlaceholderImage slot={images.gardenNight} className="aspect-[3/4] w-full" />
            </Reveal>
            <Reveal variant="mask" delay={0.15} className="mt-8">
              <PlaceholderImage slot={images.gardenEvening} className="aspect-[3/4] w-full" />
            </Reveal>
          </div>
          <div>
            <Eyebrow light>Outdoor Magic</Eyebrow>
            <SplitHeading
              as="h2"
              text="Staged for unforgettable arrivals & pheras"
              className="mb-6 font-display text-4xl font-light text-ivory-100 md:text-5xl"
            />
            <div className="border-t border-ivory-100/15 [&_h3]:text-ivory-100 [&_p]:text-ivory-100/65 [&_.border-t]:border-ivory-100/15">
              <FeatureRow index="01" title="Grand Baraat Forecourt">
                Checkered stone driveway and floral entrance gateways welcome
                horses, vintage cars, dhol troupes, and sparkler processions.
              </FeatureRow>
              <FeatureRow index="02" title="Lantern & Fairy-Light Canopies">
                Overhead fairy-light nets and palm uplighting bathe the evening
                garden in warm champagne radiance.
              </FeatureRow>
              <FeatureRow index="03" title="Open-Air Dining & Stage Zones">
                Ample turf area to separate VIP seating, main wedding stage, and
                expansive multi-cuisine buffet counters.
              </FeatureRow>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-luxe max-w-4xl">
          <Eyebrow>Garden Specifications</Eyebrow>
          <SplitHeading
            as="h2"
            text="Wedding Garden at a glance"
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
