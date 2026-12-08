import { PageHero, SplitSection, FeatureRow, CtaBand } from '@/components/Sections';
import Reveal, { SplitHeading } from '@/components/Reveal';
import PageShell from '@/components/PageShell';
import PlaceholderImage from '@/components/PlaceholderImage';
import { images } from '@/config/site';

const specs = [
  { k: 'Setting', v: 'Open-air lawn, east side of the resort' },
  { k: 'Best for', v: 'Day functions, haldi, mehendi, brunches' },
  { k: 'Capacity', v: 'To be confirmed — enquire' },
  { k: 'Staging', v: 'Mandap, stage and dining canopies' },
];

export default function VenueMiragePage() {
  return (
    <PageShell
      title="Mirage – East Lawn | Outdoor Wedding Lawn at Modi Miracle Resort, Jaipur"
      description="Mirage, the east lawn of Modi Miracle Resort — a sunlit open-air venue for haldi, mehendi and daytime celebrations in Jaipur."
    >
      <PageHero
        slot={images.mirageHero}
        eyebrow="The Venues"
        title="Mirage — The East Lawn"
        subtitle="The morning address — open sky, soft light and room for celebration to spread its arms."
      />

      <SplitSection
        slot={images.mirageDetail}
        eyebrow="The Lawn"
        title="Where mornings become festivals"
      >
        <p>
          Mirage catches the early sun and holds it — a wide, level lawn
          framed by colonnades and palm lines, made for the functions that
          start with dhol and end with everyone dancing. Haldi, mehendi,
          welcome brunches and outdoor cocktail hours all find their natural
          home here.
        </p>
        <p>
          Canopies, seating and stage structures are planned around sight
          lines and shade, so daytime events stay comfortable through every
          season.
        </p>
      </SplitSection>

      <section className="bg-charcoal-950 py-20 md:py-28">
        <div className="container-luxe grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="mask" duration={1.3}>
            <PlaceholderImage slot={images.homeLawns} className="aspect-[4/3] w-full" parallax />
          </Reveal>
          <div>
            <Reveal variant="fade" className="mb-5 flex items-center gap-4">
              <span className="divider-gold" />
              <span className="eyebrow !text-champagne-400">In Detail</span>
            </Reveal>
            <SplitHeading
              text="What Mirage does best"
              className="mb-4 font-display text-4xl font-light text-ivory-100 md:text-5xl"
            />
            <div className="border-t border-ivory-100/10 [&_h3]:text-ivory-100 [&_p]:text-ivory-100/60 [&_span]:text-champagne-500 [&_.border-t]:border-ivory-100/10">
              <FeatureRow index="I" title="Haldi & mehendi">
                Marigold tones against green lawns, folk performers and unhurried afternoons.
              </FeatureRow>
              <FeatureRow index="II" title="Outdoor ceremonies">
                Mandap styling under open sky with the resort architecture as backdrop.
              </FeatureRow>
              <FeatureRow index="III" title="Cocktail evenings">
                String-lit evenings with live counters and a sunset that needs no decor budget.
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
        title="Plan a Day on the Lawn"
        text="Share your dates and functions — we will suggest whether Mirage, Moonlight or both belong in your plan."
      />
    </PageShell>
  );
}
