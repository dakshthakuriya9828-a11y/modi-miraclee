import { PageHero, SplitSection, FeatureRow, CtaBand } from '@/components/Sections';
import Reveal, { SplitHeading } from '@/components/Reveal';
import PageShell from '@/components/PageShell';
import PlaceholderImage from '@/components/PlaceholderImage';
import { images } from '@/config/site';

const specs = [
  { k: 'Setting', v: 'Signature waterfall setting' },
  { k: 'Best for', v: 'Evening receptions, photo moments, vows' },
  { k: 'Capacity', v: 'To be confirmed — enquire' },
  { k: 'Staging', v: 'Waterfall backdrop with terraced seating' },
];

export default function VenueFallsPage() {
  return (
    <PageShell
      title="Miracle Falls | Signature Waterfall Venue at Modi Miracle Resort, Jaipur"
      description="Miracle Falls — the signature waterfall setting of Modi Miracle Resort, Jaipur. Water, light and music for evenings that deserve an ovation."
    >
      <PageHero
        slot={images.fallsHero}
        eyebrow="The Signature Setting"
        title="Miracle Falls"
        subtitle="A cascading wall of water and light — the most photographed corner of the resort."
      />

      <SplitSection
        slot={images.fallsDetail}
        eyebrow="The Falls"
        title="The moment guests fall silent"
      >
        <p>
          Every great resort has one image that defines it. At Modi Miracle
          Resort, it is Miracle Falls after dark — a curtain of falling water
          washed in warm light, music reflecting off stone, and a terraced
          edge where toasts are raised and vows are whispered.
        </p>
        <p>
          The space is engineered for celebration: the water feature is
          choreographed with lighting and music, sight lines are tiered so
          every guest sees the moment, and the acoustics keep speeches
          intimate even in open air.
        </p>
      </SplitSection>

      <section className="bg-charcoal-950 py-20 md:py-28">
        <div className="container-luxe grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="mask" duration={1.3}>
            <PlaceholderImage slot={images.homeFalls} className="aspect-[4/3] w-full" parallax />
          </Reveal>
          <div>
            <Reveal variant="fade" className="mb-5 flex items-center gap-4">
              <span className="divider-gold" />
              <span className="eyebrow !text-champagne-400">In Detail</span>
            </Reveal>
            <SplitHeading
              text="What Miracle Falls does best"
              className="mb-4 font-display text-4xl font-light text-ivory-100 md:text-5xl"
            />
            <div className="border-t border-ivory-100/10 [&_h3]:text-ivory-100 [&_p]:text-ivory-100/60 [&_span]:text-champagne-500 [&_.border-t]:border-ivory-100/10">
              <FeatureRow index="I" title="The first dance">
                A choreographed lights-and-water moment for the couple's opening number.
              </FeatureRow>
              <FeatureRow index="II" title="Reception portraits">
                A living backdrop that no printed set can match.
              </FeatureRow>
              <FeatureRow index="III" title="Vows & proposals">
                For evenings when a few dozen guests is the perfect number.
              </FeatureRow>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-luxe max-w-4xl">
          <SplitHeading
            text="At a glance"
            className="mb-10 font-display text-3xl font-light text-charcoal-900 md:text-4xl"
          />
          <dl>
            {specs.map((s) => (
              <Reveal key={s.k} className="flex flex-col gap-1 border-t border-charcoal-900/10 py-5 sm:flex-row sm:gap-10">
                <dt className="w-40 shrink-0 font-body text-[11px] uppercase tracking-widest2 text-charcoal-700">
                  {s.k}
                </dt>
                <dd className="font-body text-sm font-light text-charcoal-900">{s.v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand
        title="Book the Falls"
        text="Miracle Falls is scheduled around each celebration's evening programme. Enquire with your dates."
      />
    </PageShell>
  );
}
