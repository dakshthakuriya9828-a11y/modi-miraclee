import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { PageHero, SplitSection, FeatureRow, Eyebrow } from '@/components/Sections';
import Reveal, { SplitHeading } from '@/components/Reveal';
import PlaceholderImage from '@/components/PlaceholderImage';
import { images } from '@/config/site';

export default function CorporatePage() {
  return (
    <PageShell
      title="Corporate Events & Conferences | Modi Miracle Resort, Jaipur"
      description="Host corporate conferences, dealer summits, product launches, and gala dinners at Modi Miracle Resort in Jaipur — indoor Banquet Hall & open-air Garden up to 5,000 guests."
    >
      <PageHero
        slot={images.corporateHero}
        eyebrow="Corporate Events"
        title="Conferences, Launches & Gala Evenings"
        subtitle="Stage large-scale business gatherings, conventions, and annual dinners across our Banquet Hall and expansive lawn."
      />

      <SplitSection
        slot={images.ballroomHero}
        eyebrow="Indoor Conventions"
        title="Theatre presentations by day, gala dining by night"
      >
        <p>
          The indoor Banquet Hall provides a spacious, climate-controlled
          environment for corporate conferences, award ceremonies, dealer
          conventions, and executive summits. Theatre seating faces wide stage
          footprints, while adjacent areas convert smoothly for networking meals.
        </p>
        <p>
          With Banquet Hall bookings starting at an indicative ₹99,000 and full
          estate capacity reaching approximately 5,000 guests, Modi Miracle
          handles everything from focused leadership meets to flagship annual
          gatherings.
        </p>
        <div className="pt-2">
          <Link to="/enquiry" className="btn-solid">
            Request Corporate Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </SplitSection>

      <section className="bg-charcoal-950 py-20 text-ivory-100 md:py-24">
        <div className="container-luxe grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="mask">
            <PlaceholderImage slot={images.ballroomDining} className="aspect-[4/5] w-full" parallax />
          </Reveal>
          <div>
            <Eyebrow light>Corporate Formats</Eyebrow>
            <SplitHeading
              as="h2"
              text="Versatile staging for organisations"
              className="mb-6 font-display text-4xl font-light text-ivory-100 md:text-5xl"
            />
            <div className="border-t border-ivory-100/15 [&_h3]:text-ivory-100 [&_p]:text-ivory-100/65 [&_.border-t]:border-ivory-100/15">
              <FeatureRow index="01" title="Conferences & Dealer Meets">
                Wide Banquet Hall floor with clear stage sightlines, audio-visual
                truss readiness, and round-table banquet seating.
              </FeatureRow>
              <FeatureRow index="02" title="Product Launches & Exhibitions">
                Combine indoor unveilings with open-air display zones across the
                checkered stone forecourt and Wedding Garden.
              </FeatureRow>
              <FeatureRow index="03" title="Annual Galas & Networking Nights">
                Host formal dinners indoors or fairy-lit outdoor cocktail
                evenings; confirm exact AV and catering arrangements with our team.
              </FeatureRow>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
