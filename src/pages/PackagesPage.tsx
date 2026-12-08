import { Link } from 'react-router-dom';
import { Check, ArrowRight, Info } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { PageHero, Eyebrow } from '@/components/Sections';
import Reveal, { SplitHeading, StaggerGroup } from '@/components/Reveal';
import { images, businessFacts } from '@/config/site';

export default function PackagesPage() {
  return (
    <PageShell
      title="Wedding Packages | Modi Miracle Resort, Jaipur"
      description="Explore wedding packages at Modi Miracle Resort, Jaipur — Banquet Hall only (₹99,000), Wedding Garden only (~₹1,50,000), 1-day package (~₹1,50,000), and 3-day destination wedding (~₹6,00,000)."
    >
      <PageHero
        slot={images.packagesHero}
        eyebrow="Wedding Packages"
        title="Curated Packages for Every Scale of Celebration"
        subtitle="Transparent venue packages across our Banquet Hall and Wedding Garden — confirm exact dates and arrangements with our team."
      />

      <section className="py-20 md:py-28">
        <div className="container-luxe">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Eyebrow>Four Transparent Options</Eyebrow>
            <SplitHeading
              as="h2"
              text="Choose the stage & duration that fits your family"
              className="mx-auto font-display text-4xl font-light text-charcoal-900 md:text-5xl"
            />
            <p className="mt-4 font-body text-sm font-light leading-relaxed text-charcoal-700 md:text-base">
              Whether you require the indoor Banquet Hall for an evening
              reception or a three-day destination buyout across the entire
              estate, every option begins with honest pricing.
            </p>
          </div>

          <StaggerGroup className="grid gap-8 md:grid-cols-2">
            {businessFacts.packages.map((pkg) => {
              const isFeatured = 'featured' in pkg && pkg.featured;
              return (
                <div
                  key={pkg.id}
                  className={`flex flex-col border p-8 md:p-10 ${
                    isFeatured
                      ? 'border-champagne-500 bg-charcoal-950 text-ivory-100 shadow-2xl'
                      : 'border-charcoal-900/15 bg-ivory-50 text-charcoal-900'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-body text-[10px] uppercase tracking-widest2 text-champagne-500">
                      {pkg.duration}
                    </span>
                    {isFeatured && (
                      <span className="border border-champagne-500/40 bg-champagne-500/15 px-3 py-1 font-body text-[9px] uppercase tracking-widest2 text-champagne-300">
                        Best Combined Value
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-3xl font-light">{pkg.name}</h3>
                  <p className="mt-2 font-display text-3xl text-champagne-500">{pkg.priceLabel}</p>
                  <p className="mt-1 font-body text-xs uppercase tracking-wider opacity-70">
                    Space Included: {pkg.venueIncluded}
                  </p>

                  <p
                    className={`mt-5 font-body text-sm font-light leading-relaxed ${
                      isFeatured ? 'text-ivory-100/75' : 'text-charcoal-700'
                    }`}
                  >
                    {pkg.summary}
                  </p>

                  <ul className="mt-6 flex-1 space-y-3 border-t border-current/10 pt-5">
                    {pkg.highlights.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5 font-body text-sm font-light">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne-500" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      to="/enquiry"
                      className={`inline-flex flex-1 items-center justify-center gap-2 px-6 py-3.5 font-body text-[11px] uppercase tracking-widest2 transition-colors ${
                        isFeatured
                          ? 'bg-champagne-500 text-charcoal-950 hover:bg-champagne-400'
                          : 'bg-charcoal-900 text-ivory-100 hover:bg-champagne-600 hover:text-charcoal-950'
                      }`}
                    >
                      Enquire for This Package <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </StaggerGroup>

          <Reveal className="mt-12 border border-champagne-600/35 bg-beige-100 p-7">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-champagne-700" />
              <div className="space-y-2 font-body text-sm font-light text-charcoal-800">
                <p>
                  <strong>Confirmation Policy:</strong> {businessFacts.pricingDisclaimer}
                </p>
                <p>
                  <strong>Facilities Reminder:</strong> {businessFacts.facilities.washrooms}{' '}
                  {businessFacts.facilities.makeupRoom}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
