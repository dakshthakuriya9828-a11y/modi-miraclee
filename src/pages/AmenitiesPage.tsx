import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { PageHero, SplitSection, Eyebrow } from '@/components/Sections';
import Reveal, { SplitHeading, StaggerGroup } from '@/components/Reveal';
import { images, businessFacts } from '@/config/site';

const facilitiesList = [
  {
    title: 'Grand Indoor Banquet Hall',
    status: 'Available On Site',
    detail:
      'Chandelier-lit indoor celebration hall with coffered ceilings, decorative wall columns, and flexible seating for sangeets, receptions, and formal banquets.',
  },
  {
    title: 'Expansive Open-Air Wedding Garden',
    status: 'Available On Site',
    detail:
      'Manicured lawn space framed by palm silhouettes and colonnades — built for grand baraats, sunset mandaps, and large open-air dining.',
  },
  {
    title: 'Illuminated Foyer & Forecourt',
    status: 'Available On Site',
    detail:
      'Checkered stone arrival courtyard and coffered portico entrance designed for ceremonial baraat welcomes and guest arrivals.',
  },
  {
    title: 'Three Outdoor Washrooms',
    status: '3 Outdoor Units',
    detail:
      'Three dedicated outdoor washroom units are positioned on the resort grounds for guest access during outdoor and estate functions.',
  },
];

export default function AmenitiesPage() {
  return (
    <PageShell
      title="Amenities & Facilities | Modi Miracle Resort, Jaipur"
      description="Verified amenities and facilities at Modi Miracle Resort, Jaipur — Banquet Hall, Wedding Garden, three outdoor washrooms, and transparent notice regarding no separate makeup room."
    >
      <PageHero
        slot={images.amenitiesHero}
        eyebrow="Amenities & Facilities"
        title="Transparent Property Information"
        subtitle="Verified venue spaces and on-site facilities so families and wedding planners can coordinate every detail accurately."
      />

      <section className="py-20 md:py-28">
        <div className="container-luxe">
          <div className="mb-14 max-w-2xl">
            <Eyebrow>On-Site Facilities</Eyebrow>
            <SplitHeading
              as="h2"
              text="What is provided at the resort"
              className="font-display text-4xl font-light text-charcoal-900 md:text-5xl"
            />
            <p className="mt-4 font-body text-sm font-light leading-relaxed text-charcoal-700 md:text-base">
              {businessFacts.facilities.transparencyNote}
            </p>
          </div>

          <StaggerGroup className="grid gap-6 md:grid-cols-2">
            {facilitiesList.map((item) => (
              <div
                key={item.title}
                className="border border-charcoal-900/10 bg-ivory-50 p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 font-body text-[10px] uppercase tracking-widest2 text-champagne-700">
                    <CheckCircle2 className="h-3.5 w-3.5 text-champagne-600" />
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl text-charcoal-900">{item.title}</h3>
                <p className="mt-2 font-body text-sm font-light leading-relaxed text-charcoal-700">
                  {item.detail}
                </p>
              </div>
            ))}
          </StaggerGroup>

          {/* Transparent Makeup Room & Washrooms Notice */}
          <Reveal className="mt-10 border-2 border-champagne-600/50 bg-beige-100 p-7 md:p-10">
            <div className="flex items-start gap-4">
              <AlertTriangle className="mt-1 h-6 w-6 shrink-0 text-champagne-700" />
              <div>
                <p className="eyebrow">Important Facility Disclosures</p>
                <h3 className="mt-1 font-display text-3xl font-light text-charcoal-900">
                  Washrooms &amp; Bridal Preparation Note
                </h3>
                <div className="mt-4 grid gap-6 md:grid-cols-2">
                  <div className="border-t border-charcoal-900/10 pt-4">
                    <h4 className="font-display text-xl text-charcoal-900">
                      Three Outdoor Washrooms
                    </h4>
                    <p className="mt-2 font-body text-sm font-light leading-relaxed text-charcoal-700">
                      Modi Miracle Resort provides <strong>three outdoor washrooms</strong>{' '}
                      across the property grounds. For gatherings approaching
                      5,000 guests, families may confirm whether additional
                      mobile/event washroom units should be arranged with their
                      event planner.
                    </p>
                  </div>
                  <div className="border-t border-charcoal-900/10 pt-4">
                    <h4 className="font-display text-xl text-charcoal-900">
                      No Separate Makeup Room
                    </h4>
                    <p className="mt-2 font-body text-sm font-light leading-relaxed text-charcoal-700">
                      The property currently has <strong>no separate makeup room</strong>.
                      Brides, grooms, and styling teams should plan hair and
                      makeup preparation prior to arrival or coordinate
                      alternative arrangements directly with the resort team.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <SplitSection
        slot={images.storyHero}
        eyebrow="Confirm Arrangements"
        title="Plan every logistical detail directly with our team"
        reverse
      >
        <p>
          Because every celebration differs in guest count, ceremony timings,
          and production needs, we do not publish unverified room counts,
          kitchen specifications, or unconfirmed add-ons.
        </p>
        <p className="flex items-start gap-2.5 text-charcoal-800">
          <Info className="mt-1 h-4 w-4 shrink-0 text-champagne-600" />
          <span>
            Please contact Modi Miracle Resort directly to confirm exact power
            backup, parking logistics, decor guidelines, and event timings.
          </span>
        </p>
        <div className="pt-2 flex flex-wrap gap-4">
          <Link to="/enquiry" className="btn-solid">
            Discuss Arrangements <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/faq" className="btn-luxe-dark">
            Read FAQs
          </Link>
        </div>
      </SplitSection>
    </PageShell>
  );
}
