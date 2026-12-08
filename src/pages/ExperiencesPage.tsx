import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { PageHero, Eyebrow } from '@/components/Sections';
import Reveal, { SplitHeading, StaggerGroup } from '@/components/Reveal';
import PlaceholderImage from '@/components/PlaceholderImage';
import TiltCard from '@/components/TiltCard';
import { images } from '@/config/site';

const experiences = [
  {
    slot: images.experiencesHero,
    title: 'Chandelier & Fairy-Light Tunnel Arrivals',
    desc: 'Guests walk through glowing arched canopies lit by suspended crystal chandeliers into an evening of celebration.',
    to: '/decor-ambience',
  },
  {
    slot: images.destinationAisle,
    title: 'Candlelit Twilight Mandap Walks',
    desc: 'Reflective aisles lined with pillar candles and warm lanterns beneath tree canopies.',
    to: '/venues/wedding-garden',
  },
  {
    slot: images.celebrationsHero,
    title: 'Sparkler & Rath Baraat Entries',
    desc: 'Dramatic nighttime groom processions across the forecourt with floral raths and cold-sparkler fountains.',
    to: '/weddings',
  },
  {
    slot: images.ballroomDecor,
    title: 'Theatrical Banquet Stage Productions',
    desc: 'Custom stage architecture inside the Banquet Hall with lotus-petal glow panels and chandelier ceilings.',
    to: '/venues/banquet-hall',
  },
  {
    slot: images.decorPavilion,
    title: 'White Floral & Illuminated Pavilions',
    desc: 'Nighttime courtyard corners styled in ivory blossoms, uplighted stonework, and chandeliers.',
    to: '/gallery',
  },
  {
    slot: images.waterAmbience,
    title: 'Dusk Courtyard & Water Lighting',
    desc: 'Warm evening ambiance blending architectural stonework, uplighted palms, and serene water glow.',
    to: '/gallery',
  },
];

export default function ExperiencesPage() {
  return (
    <PageShell
      title="Luxury Wedding Experiences | Modi Miracle Resort, Jaipur"
      description="Explore the signature luxury wedding experiences at Modi Miracle Resort — twilight aisles, grand baraats, chandelier receptions, and garden celebrations."
    >
      <PageHero
        slot={images.experiencesHero}
        eyebrow="Luxury Wedding Experiences"
        title="Every Hour Has Its Own Atmosphere"
        subtitle="From golden-hour floral walks to chandelier-lit midnight receptions, discover how celebrations come alive at Modi Miracle Resort."
      />

      <section className="py-20 md:py-28">
        <div className="container-luxe">
          <div className="mb-14 max-w-2xl">
            <Eyebrow>Curated Moments</Eyebrow>
            <SplitHeading
              as="h2"
              text="Designed to stir emotion at every turn"
              className="font-display text-4xl font-light text-charcoal-900 md:text-5xl"
            />
            <p className="mt-4 font-body text-sm font-light leading-relaxed text-charcoal-700 md:text-base">
              A memorable Indian wedding is built from sensory transitions —
              sunlight to candlelight, dhol beats to quiet vows. Here are the
              experiences families bring to life across our spaces.
            </p>
          </div>

          <StaggerGroup className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((exp) => (
              <TiltCard key={exp.title} className="group border border-charcoal-900/10 bg-ivory-50 p-4">
                <Link to={exp.to} className="block">
                  <div className="overflow-hidden">
                    <PlaceholderImage
                      slot={exp.slot}
                      className="aspect-[4/5] w-full transition-transform duration-700 ease-luxe group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-medium text-charcoal-900 transition-colors group-hover:text-champagne-700">
                    {exp.title}
                  </h3>
                  <p className="mt-2 font-body text-sm font-light leading-relaxed text-charcoal-700">
                    {exp.desc}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 font-body text-[11px] uppercase tracking-widest2 text-champagne-700">
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </TiltCard>
            ))}
          </StaggerGroup>

          <Reveal className="mt-14 border border-charcoal-900/10 bg-beige-100 p-8 text-center">
            <p className="font-display text-2xl text-charcoal-900 md:text-3xl">
              Want to see every celebration photograph in one place?
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link to="/gallery" className="btn-solid">
                Open Photography Gallery <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/enquiry" className="btn-luxe-dark">
                Plan Your Experience
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
