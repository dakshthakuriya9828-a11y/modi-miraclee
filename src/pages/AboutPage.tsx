import { Link } from 'react-router-dom';
import { ArrowRight, Users, Building2, Trees, CheckCircle2 } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { PageHero, Eyebrow, SplitSection } from '@/components/Sections';
import Reveal, { SplitHeading, StaggerGroup } from '@/components/Reveal';
import { images, businessFacts } from '@/config/site';

export default function AboutPage() {
  return (
    <PageShell
      title="About Modi Miracle Resort | Luxury Wedding Destination, Jaipur"
      description="About Modi Miracle Resort in Jaipur — grand Banquet Hall, expansive Wedding Garden, ~5,000-guest capacity, and transparent wedding planning."
    >
      <PageHero
        slot={images.aboutHero}
        eyebrow="About the Resort"
        title="About Modi Miracle Resort"
        subtitle="A grand Jaipur celebration estate built to unite indoor majesty and open-air splendour for up to 5,000 guests."
      />

      <SplitSection
        slot={images.heroHome}
        eyebrow="Who We Are"
        title="Designed for milestone Indian celebrations"
      >
        <p>
          Modi Miracle Resort stands in Jaipur as a purpose-built wedding and
          event destination where grand scale feels intimate and effortless.
          Framed by stone-clad architecture, geometric jali screens, palm-lined
          lawns, and an illuminated forecourt, the property gives families a
          private stage for every ritual.
        </p>
        <p>
          Rather than splitting your wedding across distant banquet halls and
          disconnected gardens, Modi Miracle brings together a crystal-lit
          indoor Banquet Hall and an expansive open-air Wedding Garden inside
          one cohesive estate.
        </p>
        <div className="pt-3 flex flex-wrap gap-4">
          <Link to="/our-story" className="btn-solid">
            Read Our Story <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/wedding-venues" className="btn-luxe-dark">
            Explore Venues
          </Link>
        </div>
      </SplitSection>

      <section className="bg-charcoal-950 py-20 text-ivory-100 md:py-24">
        <div className="container-luxe">
          <Eyebrow light>Verified Estate Highlights</Eyebrow>
          <SplitHeading
            as="h2"
            text="Scale, clarity, and architectural character"
            className="mb-12 max-w-2xl font-display text-4xl font-light text-ivory-100 md:text-5xl"
          />

          <StaggerGroup className="grid gap-8 md:grid-cols-3">
            <div className="border border-champagne-500/25 bg-charcoal-900/60 p-8">
              <Users className="h-7 w-7 text-champagne-400" strokeWidth={1.5} />
              <h3 className="mt-5 font-display text-2xl text-ivory-100">~5,000 Guests</h3>
              <p className="mt-3 font-body text-sm font-light leading-relaxed text-ivory-100/70">
                {businessFacts.capacityDetail} Ideal for grand baraats, community
                dinners, and multi-family receptions.
              </p>
            </div>
            <div className="border border-champagne-500/25 bg-charcoal-900/60 p-8">
              <Building2 className="h-7 w-7 text-champagne-400" strokeWidth={1.5} />
              <h3 className="mt-5 font-display text-2xl text-ivory-100">Grand Banquet Hall</h3>
              <p className="mt-3 font-body text-sm font-light leading-relaxed text-ivory-100/70">
                Chandelier-lit indoor hall with coffered ceilings and customisable
                stage &amp; banquet seating, starting at ₹99,000 (confirm with resort).
              </p>
            </div>
            <div className="border border-champagne-500/25 bg-charcoal-900/60 p-8">
              <Trees className="h-7 w-7 text-champagne-400" strokeWidth={1.5} />
              <h3 className="mt-5 font-display text-2xl text-ivory-100">Expansive Wedding Garden</h3>
              <p className="mt-3 font-body text-sm font-light leading-relaxed text-ivory-100/70">
                Lush open-air grounds designed for sunset mandaps, dhol-lit
                baraats, and fairy-light receptions (approx. ₹1,50,000).
              </p>
            </div>
          </StaggerGroup>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-luxe grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal className="border border-charcoal-900/10 bg-beige-100 p-8 md:p-10">
            <Eyebrow>Transparency First</Eyebrow>
            <h2 className="font-display text-3xl font-light text-charcoal-900 md:text-4xl">
              Honest details for seamless planning
            </h2>
            <ul className="mt-6 space-y-4 font-body text-sm font-light text-charcoal-800">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-champagne-600" />
                <span>{businessFacts.capacityDetail}</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-champagne-600" />
                <span>{businessFacts.facilities.washrooms}</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-champagne-600" />
                <span>{businessFacts.facilities.makeupRoom}</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-champagne-600" />
                <span>{businessFacts.pricingDisclaimer}</span>
              </li>
            </ul>
          </Reveal>

          <div>
            <Eyebrow>Explore Further</Eyebrow>
            <h3 className="font-display text-3xl font-light text-charcoal-900">
              Every detail, documented clearly
            </h3>
            <p className="mt-4 font-body text-sm font-light leading-relaxed text-charcoal-700">
              Inspect our capacity guide, amenities disclosure, full 26-photo
              visual archive, and package pricing pages — or schedule a call
              with our Jaipur team to walk the grounds in person.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link to="/amenities" className="btn-solid">
                Amenities &amp; Facilities
              </Link>
              <Link to="/pricing" className="btn-luxe-dark">
                Pricing Information
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
