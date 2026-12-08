import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { PageHero, SplitSection, Eyebrow } from '@/components/Sections';
import { SplitHeading, StaggerGroup } from '@/components/Reveal';
import PlaceholderImage from '@/components/PlaceholderImage';
import { images } from '@/config/site';

const milestones = [
  {
    slot: images.privateHero,
    title: 'Engagements & Ring Ceremonies',
    desc: 'Romantic evening floral stages and fairy-light backdrops designed for intimate vows and family toasts.',
  },
  {
    slot: images.celebrationsConfetti,
    title: 'Milestone Birthdays',
    desc: 'Celebrate 1st, 25th, 50th, or 75th birthdays with live music, themed decor, and joyful family gatherings.',
  },
  {
    slot: images.gardenSunset,
    title: 'Silver & Golden Anniversaries',
    desc: 'Honour decades together with sunset courtyard receptions or chandelier-lit dinners in the Banquet Hall.',
  },
  {
    slot: images.ballroomDining,
    title: 'Family Reunions & Festive Galas',
    desc: 'Flexible indoor and open-air spaces scaled to welcome extended families comfortably.',
  },
];

export default function SocialPage() {
  return (
    <PageShell
      title="Birthday & Private Celebrations | Modi Miracle Resort, Jaipur"
      description="Host milestone birthdays, wedding anniversaries, engagements, and private family celebrations at Modi Miracle Resort, Jaipur."
    >
      <PageHero
        slot={images.privateHero}
        eyebrow="Private Celebrations"
        title="Birthdays, Anniversaries & Private Milestones"
        subtitle="Bring the elegance of a luxury Jaipur resort to every family milestone — from ring ceremonies to golden jubilees."
      />

      <SplitSection
        slot={images.decorPavilion}
        eyebrow="Bespoke Gatherings"
        title="Intimate charm or grand celebration"
      >
        <p>
          Not every unforgettable evening is a three-day wedding. Modi Miracle
          Resort welcomes private milestone birthdays, anniversary dinners,
          baby showers, and engagement parties — offering the choice of our
          indoor Banquet Hall (₹99,000 indicative) or open-air Wedding Garden.
        </p>
        <p>
          Share your preferred date, guest count, and theme ideas with our team
          so we can confirm availability and customise arrangements directly.
        </p>
        <div className="pt-2">
          <Link to="/enquiry" className="btn-solid">
            Plan a Private Event <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </SplitSection>

      <section className="bg-beige-100 py-20 md:py-28">
        <div className="container-luxe">
          <div className="mb-12 max-w-2xl">
            <Eyebrow>Celebration Styles</Eyebrow>
            <SplitHeading
              as="h2"
              text="Occasions we host with pride"
              className="font-display text-4xl font-light text-charcoal-900 md:text-5xl"
            />
          </div>

          <StaggerGroup className="grid gap-8 md:grid-cols-2">
            {milestones.map((m) => (
              <div key={m.title} className="grid overflow-hidden border border-charcoal-900/10 bg-ivory-50 sm:grid-cols-2">
                <PlaceholderImage slot={m.slot} className="aspect-[4/5] h-full w-full" />
                <div className="flex flex-col justify-center p-7">
                  <h3 className="font-display text-2xl text-charcoal-900">{m.title}</h3>
                  <p className="mt-3 font-body text-sm font-light leading-relaxed text-charcoal-700">
                    {m.desc}
                  </p>
                </div>
              </div>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </PageShell>
  );
}
