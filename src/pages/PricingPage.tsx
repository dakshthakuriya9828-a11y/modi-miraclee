import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, Phone, MessageCircle } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { PageHero, Eyebrow } from '@/components/Sections';
import Reveal, { SplitHeading } from '@/components/Reveal';
import { images, businessFacts, site } from '@/config/site';

export default function PricingPage() {
  const [selectedId, setSelectedId] = useState<string>(businessFacts.packages[2].id);
  const chosen = businessFacts.packages.find((p) => p.id === selectedId) ?? businessFacts.packages[0];

  return (
    <PageShell
      title="Pricing & Cost Information | Modi Miracle Resort, Jaipur"
      description="Transparent pricing guide for Modi Miracle Resort — Banquet Hall ₹99,000, Wedding Garden approx. ₹1,50,000, 1-Day Both approx. ₹1,50,000, 3-Day Destination approx. ₹6,00,000."
    >
      <PageHero
        slot={images.pricingHero}
        eyebrow="Pricing & Cost Information"
        title="Clear, Honest Tariff Overview"
        subtitle="Indicative venue and package rates published transparently so your family can plan with confidence."
      />

      <section className="py-20 md:py-28">
        <div className="container-luxe">
          <div className="mb-12 max-w-2xl">
            <Eyebrow>Indicative Tariff Schedule</Eyebrow>
            <SplitHeading
              as="h2"
              text="Published venue & package estimates"
              className="font-display text-4xl font-light text-charcoal-900 md:text-5xl"
            />
          </div>

          {/* Clean Responsive Table */}
          <div className="overflow-x-auto border border-charcoal-900/15 bg-ivory-50">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-charcoal-900/15 bg-charcoal-950 text-ivory-100">
                  <th className="px-6 py-4 font-body text-[11px] uppercase tracking-widest2 text-champagne-400">
                    Option / Package
                  </th>
                  <th className="px-6 py-4 font-body text-[11px] uppercase tracking-widest2 text-champagne-400">
                    Venue Included
                  </th>
                  <th className="px-6 py-4 font-body text-[11px] uppercase tracking-widest2 text-champagne-400">
                    Duration
                  </th>
                  <th className="px-6 py-4 font-body text-[11px] uppercase tracking-widest2 text-champagne-400">
                    Indicative Price
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-900/10 font-body text-sm">
                {businessFacts.packages.map((p) => (
                  <tr key={p.id} className="transition-colors hover:bg-beige-100/60">
                    <td className="px-6 py-5 font-display text-2xl text-charcoal-900">{p.name}</td>
                    <td className="px-6 py-5 font-light text-charcoal-700">{p.venueIncluded}</td>
                    <td className="px-6 py-5 font-light text-charcoal-700">{p.duration}</td>
                    <td className="px-6 py-5 font-display text-2xl text-champagne-700">
                      {p.priceLabel}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Interactive Estimate Selector */}
          <div className="mt-14 grid gap-10 border border-champagne-500/35 bg-charcoal-950 p-8 text-ivory-100 lg:grid-cols-2 lg:p-12">
            <div>
              <Eyebrow light>Quick Cost Selector</Eyebrow>
              <h3 className="font-display text-3xl font-light text-ivory-100 md:text-4xl">
                Preview your preferred format
              </h3>
              <p className="mt-3 font-body text-sm font-light text-ivory-100/70">
                Select one of our four standard formats to view its indicative
                cost and send a pre-filled enquiry directly to the resort.
              </p>

              <div className="mt-6 grid gap-3">
                {businessFacts.packages.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedId(p.id)}
                    className={`flex items-center justify-between border px-5 py-3.5 text-left transition-colors ${
                      selectedId === p.id
                        ? 'border-champagne-400 bg-champagne-500/15 text-ivory-100'
                        : 'border-ivory-100/15 text-ivory-100/75 hover:border-champagne-500/50'
                    }`}
                  >
                    <span className="font-display text-xl">{p.name}</span>
                    <span className="font-body text-xs text-champagne-400">{p.price}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between border border-champagne-500/25 bg-charcoal-900/70 p-7">
              <div>
                <p className="eyebrow !text-champagne-400">{chosen.duration}</p>
                <h4 className="mt-2 font-display text-3xl text-ivory-100">{chosen.name}</h4>
                <p className="mt-3 font-display text-4xl text-champagne-400">{chosen.priceLabel}</p>
                <p className="mt-4 font-body text-sm font-light leading-relaxed text-ivory-100/75">
                  {chosen.summary}
                </p>
              </div>

              <div className="mt-7 space-y-3 border-t border-ivory-100/10 pt-6">
                <Link to="/enquiry" className="btn-luxe w-full">
                  Confirm This Package via Enquiry <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`${site.whatsappUrl}?text=${encodeURIComponent(
                      `Hello ${site.name}, I would like to confirm availability and final pricing for: ${chosen.name} (${chosen.priceLabel}).`,
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 border border-[#258a53] bg-[#1F6E43]/30 px-4 py-3 font-body text-[11px] uppercase tracking-widest2 text-ivory-100 hover:bg-[#1F6E43]"
                  >
                    <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
                  </a>
                  <a
                    href={site.phoneHref}
                    className="inline-flex flex-1 items-center justify-center gap-2 border border-ivory-100/20 px-4 py-3 font-body text-[11px] uppercase tracking-widest2 text-ivory-100 hover:border-champagne-400"
                  >
                    <Phone className="h-4 w-4" /> Call {site.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <Reveal className="mt-10 flex items-start gap-3 border border-charcoal-900/15 bg-beige-100 p-6 text-sm font-light text-charcoal-800">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-champagne-700" />
            <p>
              <strong>Important Notice:</strong> {businessFacts.pricingDisclaimer}{' '}
              Additional arrangements such as custom floral decor, outside
              catering, sound/lighting production, or seasonal dates are
              finalised directly in consultation with Modi Miracle Resort.
            </p>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
