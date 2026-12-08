import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero, SplitSection, CtaBand } from '@/components/Sections';
import Reveal, { SplitHeading, StaggerGroup } from '@/components/Reveal';
import PageShell from '@/components/PageShell';
import { images } from '@/config/site';

const services = [
  {
    title: 'Wedding Banquets',
    text: 'Multi-cuisine spreads, live counters and plated gala dinners, scaled from intimate gatherings to grand guest lists.',
    to: '/weddings',
  },
  {
    title: 'Menus Composed for You',
    text: 'Every celebration begins with a tasting — regional specialities, family recipes, dietary care and signature cocktails.',
    to: '/dining',
  },
  {
    title: 'Corporate & Social Catering',
    text: 'Conferences, launches, birthdays and anniversaries — service formats that match the occasion\'s formality.',
    to: '/corporate-events',
  },
  {
    title: 'Off-Site Catering',
    text: 'The Modi Miracle kitchen and service team can travel to your chosen venue within and around Jaipur.',
    to: '/contact',
  },
];

export default function CateringPage() {
  return (
    <PageShell
      title="Food & Catering | Banquet Catering at Modi Miracle Resort, Jaipur"
      description="Food and catering at Modi Miracle Resort — wedding banquets, curated menus, live counters and off-site catering across Jaipur."
    >
      <PageHero
        slot={images.cateringHero}
        eyebrow="Food & Catering"
        title="Catering That Becomes the Story"
        subtitle="Guests forget table numbers. They never remember-then-forget a great meal."
      />

      <SplitSection
        slot={images.cateringDetail}
        eyebrow="The Service"
        title="A kitchen built for weddings"
      >
        <p>
          Catering is where celebrations are won or lost. Our banquet kitchen
          is built to serve large guest lists without compromise — parallel
          live stations, plated-gala capability, and a service brigade trained
          for Indian wedding timing, where dinner begins when it begins.
        </p>
        <p>
          Hygiene, dietary care and consistency across hundreds of covers are
          the quiet disciplines behind every visible flourish.
        </p>
      </SplitSection>

      <section className="bg-beige-100 py-20 md:py-28">
        <div className="container-luxe">
          <div className="mb-14 max-w-2xl">
            <SplitHeading
              text="What we cater"
              className="font-display text-4xl font-light text-charcoal-900 md:text-5xl"
            />
          </div>
          <StaggerGroup className="grid gap-8 sm:grid-cols-2">
            {services.map((s, i) => (
              <Reveal key={s.title} className="group border-t border-charcoal-900/15 pt-8">
                <span className="font-display text-2xl italic text-champagne-600">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-display text-2xl font-medium text-charcoal-900 transition-colors duration-300 group-hover:text-champagne-600">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-lg font-body text-sm font-light leading-relaxed text-charcoal-700">
                  {s.text}
                </p>
                <Link
                  to={s.to}
                  className="group/link mt-4 inline-flex items-center gap-3 font-body text-xs uppercase tracking-widest2 text-champagne-600"
                >
                  Explore
                  <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover/link:translate-x-2" />
                </Link>
              </Reveal>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <SplitSection
        slot={images.homeDining}
        eyebrow="Sweet Endings"
        title="The dessert promenade"
        reverse
      >
        <p>
          No celebration at Modi Miracle ends quietly. Our dessert counters —
          live jalebi, chocolate rooms, mithai reinvented as patisserie — are
          designed to be the last thing guests photograph, and the first thing
          they mention on the drive home.
        </p>
      </SplitSection>

      <CtaBand
        title="Plan the Menu"
        text="Share your event and approximate guest count — our culinary team will propose a menu for your tasting."
      />
    </PageShell>
  );
}
