import { PageHero, CtaBand } from '@/components/Sections';
import Reveal, { SplitHeading, StaggerGroup } from '@/components/Reveal';
import PageShell from '@/components/PageShell';
import PlaceholderImage from '@/components/PlaceholderImage';
import { images } from '@/config/site';
import { Award, Sparkles, HeartHandshake } from 'lucide-react';

/**
 * NOTE: No awards, ratings or third-party claims are invented here.
 * The cards below are structured slots — add verified awards, titles and
 * recognitions as they are confirmed by the resort.
 */
const recognitionSlots = [
  {
    icon: Award,
    title: 'Add verified award or recognition',
    text: 'Replace this card with a confirmed award, title or press feature. Nothing here is claimed until verified.',
  },
  {
    icon: Sparkles,
    title: 'Add a signature highlight',
    text: 'A defining feature of the resort worth celebrating — the grand ballroom, the waterfall, or a record celebration hosted.',
  },
  {
    icon: HeartHandshake,
    title: 'Add a guest or partner commendation',
    text: 'A verified note of appreciation from a family, planner or partner organisation.',
  },
];

export default function AwardsPage() {
  return (
    <PageShell
      title="Awards & Highlights | Modi Miracle Resort, Jaipur"
      description="Recognition and highlights of Modi Miracle Resort. Award details are added only once verified."
    >
      <PageHero
        slot={images.awardsHero}
        eyebrow="Awards & Highlights"
        title="Recognition, Earned Quietly"
        subtitle="This page is reserved for verified awards, titles and milestones — each added only once confirmed."
      />

      <section className="py-20 md:py-28">
        <div className="container-luxe">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <SplitHeading
              text="Nothing claimed before it is earned"
              className="mx-auto font-display text-4xl font-light text-charcoal-900 md:text-5xl"
            />
            <Reveal delay={0.2}>
              <p className="mt-5 font-body text-sm font-light leading-relaxed text-charcoal-700 md:text-base">
                We do not publish ratings, rankings or awards that cannot be
                verified. As recognitions are confirmed, they will appear here
                with their awarding body and year.
              </p>
            </Reveal>
          </div>
          <StaggerGroup className="grid gap-8 md:grid-cols-3">
            {recognitionSlots.map((r) => (
              <Reveal
                key={r.title}
                className="border border-charcoal-900/10 bg-ivory-50 p-8 transition-colors duration-500 hover:border-champagne-600/50"
              >
                <r.icon className="h-7 w-7 text-champagne-600" strokeWidth={1.5} />
                <h3 className="mt-5 font-display text-xl font-medium text-charcoal-900">{r.title}</h3>
                <p className="mt-3 font-body text-sm font-light leading-relaxed text-charcoal-700">{r.text}</p>
              </Reveal>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-beige-100 py-20 md:py-28">
        <div className="container-luxe grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="mask" duration={1.3}>
            <PlaceholderImage slot={images.homeGallery1} className="aspect-[16/10] w-full" />
          </Reveal>
          <div>
            <SplitHeading
              text="Our proudest highlight is a phone that never stops ringing"
              className="mb-4 font-display text-4xl font-light text-charcoal-900 md:text-5xl"
            />
            <Reveal delay={0.15}>
              <p className="font-body text-sm font-light leading-relaxed text-charcoal-700 md:text-base">
                Families who celebrated with us recommending the resort to
                their friends — that is the recognition we value most. The
                formal honours will follow; the word of mouth has already begun.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title="Be Part of the Story"
        text="Enquire today and host a celebration worth remembering — and perhaps the resort's next highlight."
      />
    </PageShell>
  );
}
