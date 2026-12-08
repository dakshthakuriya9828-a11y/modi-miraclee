import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { PageHero, SplitSection, Eyebrow } from '@/components/Sections';
import { SplitHeading, StaggerGroup } from '@/components/Reveal';
import PlaceholderImage from '@/components/PlaceholderImage';
import { images } from '@/config/site';

const decorThemes = [
  {
    slot: images.venuesHero,
    title: 'Ivory Floral & Seven-Chandelier Stage',
    text: 'Layered white floral waves paired with cascading tiered crystal chandeliers for timeless evening receptions.',
  },
  {
    slot: images.decorEntrance,
    title: 'Crimson Velvet & Floral Entrance Gateway',
    text: 'Lush red-and-ivory floral arches, hanging woven baskets, and warm chandeliers welcoming guests from step one.',
  },
  {
    slot: images.decorHaldi,
    title: 'Marigold & Fuchsia Haldi Corners',
    text: 'Cheerful sunlit and fairy-lit seating corners anchored with vibrant textiles and floor cushions.',
  },
  {
    slot: images.decorPavilion,
    title: 'Illuminated Garden Pavilions',
    text: 'Ivory blossoms, stone fountains, and warm uplighting sculpted into focal photo corners.',
  },
];

export default function DecorAmbiencePage() {
  return (
    <PageShell
      title="Wedding Decorations & Ambience | Modi Miracle Resort, Jaipur"
      description="Explore wedding decor themes, floral stages, chandelier ceilings, mandap aisles, and lighting ambience at Modi Miracle Resort."
    >
      <PageHero
        slot={images.decorHero}
        eyebrow="Decorations & Ambience"
        title="Staging Emotion Through Light & Florals"
        subtitle="See how Modi Miracle Resort's Banquet Hall and Wedding Garden transform across royal, modern, and floral wedding themes."
      />

      <SplitSection
        slot={images.storyHero}
        eyebrow="Architectural Backdrop"
        title="An estate that elevates every decor concept"
      >
        <p>
          Great decor begins with balanced architecture. From the illuminated
          coffered foyer and patterned flooring to the clean stone colonnades
          and chandelier-ready Banquet Hall ceiling, Modi Miracle Resort gives
          wedding designers a richly proportioned canvas.
        </p>
        <p>
          Decor, floral styling, and custom production arrangements are planned
          and confirmed separately with the resort or your appointed wedding
          planner so every budget and aesthetic preference is honoured.
        </p>
        <div className="pt-2">
          <Link to="/enquiry" className="btn-solid">
            Discuss Decor Arrangements <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </SplitSection>

      <section className="bg-charcoal-950 py-20 text-ivory-100 md:py-28">
        <div className="container-luxe">
          <Eyebrow light>Signature Themes</Eyebrow>
          <SplitHeading
            as="h2"
            text="Ambience captured across our grounds"
            className="mb-12 max-w-2xl font-display text-4xl font-light text-ivory-100 md:text-5xl"
          />

          <StaggerGroup className="grid gap-10 md:grid-cols-2">
            {decorThemes.map((t) => (
              <div key={t.title} className="border border-champagne-500/20 bg-charcoal-900/60 p-5">
                <PlaceholderImage
                  slot={t.slot}
                  className={`${t.slot.orientation === 'landscape' ? 'aspect-[16/10]' : 'aspect-[4/5]'} w-full`}
                />
                <h3 className="mt-5 font-display text-2xl text-ivory-100">{t.title}</h3>
                <p className="mt-2 font-body text-sm font-light leading-relaxed text-ivory-100/70">
                  {t.text}
                </p>
              </div>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </PageShell>
  );
}
