import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { PageHero, SplitSection, Eyebrow } from '@/components/Sections';
import { SplitHeading, StaggerGroup } from '@/components/Reveal';
import PlaceholderImage from '@/components/PlaceholderImage';
import { images } from '@/config/site';

const rituals = [
  {
    slot: images.decorHaldi,
    name: 'Haldi & Mehendi',
    venue: 'Wedding Garden',
    text: 'Bright floral drapes, floor bolsters, and open-air sunshine or string-lit evening warmth.',
    to: '/venues/wedding-garden',
  },
  {
    slot: images.celebrationsHero,
    name: 'Grand Baraat',
    venue: 'Forecourt & Garden',
    text: 'Checkered driveway and floral entrance gateways for rath processions, dhol, and sparkler welcomes.',
    to: '/venues/wedding-garden',
  },
  {
    slot: images.ballroomStage,
    name: 'Sangeet Night',
    venue: 'Banquet Hall',
    text: 'Theatre-style seating, LED stage backdrops, and crystal chandeliers built for dance and celebration.',
    to: '/venues/banquet-hall',
  },
  {
    slot: images.gardenEvening,
    name: 'Pheras & Reception',
    venue: 'Hall + Garden',
    text: 'Sacred starlit mandap vows and grand receptions accommodating up to approximately 5,000 guests.',
    to: '/wedding-packages',
  },
];

export default function WeddingsPage() {
  return (
    <PageShell
      title="Wedding Celebrations | Modi Miracle Resort, Jaipur"
      description="Celebrate every Indian wedding ritual at Modi Miracle Resort, Jaipur — Haldi, Mehendi, Baraat, Sangeet, Pheras, and Grand Receptions up to 5,000 guests."
    >
      <PageHero
        slot={images.celebrationsHero}
        eyebrow="Wedding Celebrations"
        title="Every Sacred Ritual, Unforgettably Staged"
        subtitle="From joyful confetti-filled baraats to quiet candlelit pheras, celebrate each chapter at one Jaipur resort."
      />

      <SplitSection
        slot={images.celebrationsConfetti}
        eyebrow="The Spirit"
        title="Built for the joy, warmth, and scale of Indian weddings"
      >
        <p>
          An Indian wedding is a celebration of families coming together in full
          colour, music, and hospitality. Modi Miracle Resort gives every event
          its rightful scale — whether it is a daytime confetti-filled baraat on
          the forecourt or an evening banquet beneath chandeliers.
        </p>
        <p>
          By uniting the indoor Banquet Hall and expansive Wedding Garden in one
          address, guests move smoothly between rituals without long travel.
        </p>
        <div className="pt-2 flex flex-wrap gap-4">
          <Link to="/wedding-packages" className="btn-solid">
            View Packages <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/venue-capacity" className="btn-luxe-dark">
            5,000-Guest Capacity
          </Link>
        </div>
      </SplitSection>

      <section className="bg-charcoal-950 py-20 text-ivory-100 md:py-28">
        <div className="container-luxe">
          <div className="mb-12 text-center">
            <Eyebrow light>Ritual by Ritual</Eyebrow>
            <SplitHeading
              as="h2"
              text="Four chapters of your wedding"
              className="mx-auto font-display text-4xl font-light text-ivory-100 md:text-5xl"
            />
          </div>

          <StaggerGroup className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {rituals.map((r) => (
              <Link key={r.name} to={r.to} className="group block border border-champagne-500/20 bg-charcoal-900/60 p-4">
                <div className="overflow-hidden">
                  <PlaceholderImage
                    slot={r.slot}
                    className="aspect-[3/4] w-full transition-transform duration-700 ease-luxe group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 font-body text-[10px] uppercase tracking-widest2 text-champagne-400">
                  {r.venue}
                </p>
                <h3 className="mt-1 font-display text-2xl text-ivory-100 group-hover:text-champagne-300">
                  {r.name}
                </h3>
                <p className="mt-2 font-body text-xs font-light leading-relaxed text-ivory-100/70">
                  {r.text}
                </p>
              </Link>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </PageShell>
  );
}
