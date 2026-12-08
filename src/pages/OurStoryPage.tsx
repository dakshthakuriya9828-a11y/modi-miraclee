import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { PageHero, Eyebrow, SplitSection, FeatureRow } from '@/components/Sections';
import Reveal, { SplitHeading } from '@/components/Reveal';
import PlaceholderImage from '@/components/PlaceholderImage';
import { images } from '@/config/site';

export default function OurStoryPage() {
  return (
    <PageShell
      title="Our Story | Modi Miracle Resort, Jaipur"
      description="Discover the story behind Modi Miracle Resort in Jaipur — built around bringing grand Indian wedding rituals together at one regal destination."
    >
      <PageHero
        slot={images.storyHero}
        eyebrow="Our Story"
        title="Crafted for Celebrations That Stay With You"
        subtitle="Why Modi Miracle Resort was envisioned as a complete wedding estate in Jaipur."
      />

      <SplitSection
        slot={images.aboutStory}
        eyebrow="The Origin"
        title="Born from the rhythm of Indian weddings"
      >
        <p>
          Every Indian wedding carries days of anticipation — morning haldi
          laughter, afternoon mehendi music, thunderous evening baraats, and
          quiet midnight vows. Too often, families spend half their celebration
          in traffic shuttling guests between small halls and distant lawns.
        </p>
        <p>
          Modi Miracle Resort was conceived to solve that experience gracefully:
          a single architectural estate in Jaipur offering both a grand indoor
          Banquet Hall and a vast open-air Wedding Garden capable of hosting
          up to approximately 5,000 guests without fragmentation.
        </p>
      </SplitSection>

      <section className="bg-charcoal-950 py-20 text-ivory-100 md:py-24">
        <div className="container-luxe grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="mask">
            <PlaceholderImage slot={images.destinationHero} className="aspect-[4/3] w-full" parallax />
          </Reveal>
          <div>
            <Eyebrow light>Architectural Philosophy</Eyebrow>
            <SplitHeading
              as="h2"
              text="Three principles guiding every square foot"
              className="mb-6 font-display text-4xl font-light text-ivory-100 md:text-5xl"
            />
            <div className="border-t border-ivory-100/15 [&_h3]:text-ivory-100 [&_p]:text-ivory-100/65 [&_.border-t]:border-ivory-100/15">
              <FeatureRow index="01" title="Photogenic Sightlines">
                From the checkered stone forecourt and jali portals to the
                chandelier ceiling inside, spaces are proportioned so wedding
                films and portraits naturally glow.
              </FeatureRow>
              <FeatureRow index="02" title="Indoor + Outdoor Harmony">
                Families can stage daytime rituals in the Wedding Garden and
                transition effortlessly into the air-conditioned Banquet Hall
                steps away.
              </FeatureRow>
              <FeatureRow index="03" title="Clear, Honest Hosting">
                We communicate exact guest scale, transparent tariffs, and true
                property facilities upfront so every couple and planner builds on
                solid ground.
              </FeatureRow>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-luxe max-w-4xl text-center">
          <Eyebrow>Next Chapter</Eyebrow>
          <SplitHeading
            as="h2"
            text="Your story unfolds here"
            className="mx-auto font-display text-4xl font-light text-charcoal-900 md:text-5xl"
          />
          <p className="mx-auto mt-5 max-w-2xl font-body text-sm font-light leading-relaxed text-charcoal-700 md:text-base">
            Whether you are planning a single-day Banquet Hall celebration, an
            open-air Wedding Garden reception, or a three-day Jaipur destination
            wedding, our team is ready to welcome your family for a site tour.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/wedding-venues" className="btn-solid">
              Explore Our Venues <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/enquiry" className="btn-luxe-dark">
              Request a Visit
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
