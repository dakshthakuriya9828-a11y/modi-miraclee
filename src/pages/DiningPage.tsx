import { PageHero, SplitSection, FeatureRow, CtaBand } from '@/components/Sections';
import Reveal, { SplitHeading } from '@/components/Reveal';
import PageShell from '@/components/PageShell';
import PlaceholderImage from '@/components/PlaceholderImage';
import { images } from '@/config/site';

export default function DiningPage() {
  return (
    <PageShell
      title="Dining | Restaurants at Modi Miracle Resort, Jaipur"
      description="Dining at Modi Miracle Resort — royal Rajasthani cuisine, global gourmet menus and celebrations served with ceremony."
    >
      <PageHero
        slot={images.diningHero}
        eyebrow="Dining"
        title="A Feast Worth the Journey"
        subtitle="Royal Rajasthani kitchens, global gourmet menus and tables set with ceremony."
      />

      <SplitSection
        slot={images.diningPlating}
        eyebrow="The Kitchen"
        title="Rajasthan on a plate, the world beside it"
      >
        <p>
          Our kitchens honour the cooking of Rajasthan — slow-cooked
          preparations, breads finished over flame and recipes carried
          through royal households — while the wider menu travels through
          pan-Indian and international favourites, so every guest at every
          table finds something memorable.
        </p>
        <p>
          Menus for weddings and events are composed through personal
          tastings with our culinary team, from welcome drinks to the final
          midnight snack.
        </p>
      </SplitSection>

      <section className="bg-charcoal-950 py-20 md:py-28">
        <div className="container-luxe grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="mask" duration={1.3}>
            <PlaceholderImage slot={images.homeDining} className="aspect-[4/3] w-full" parallax />
          </Reveal>
          <div>
            <Reveal variant="fade" className="mb-5 flex items-center gap-4">
              <span className="divider-gold" />
              <span className="eyebrow !text-champagne-400">The Table</span>
            </Reveal>
            <SplitHeading
              text="Ways to dine"
              className="mb-4 font-display text-4xl font-light text-ivory-100 md:text-5xl"
            />
            <div className="border-t border-ivory-100/10 [&_h3]:text-ivory-100 [&_p]:text-ivory-100/60 [&_span]:text-champagne-500 [&_.border-t]:border-ivory-100/10">
              <FeatureRow index="I" title="All-day restaurant">
                À la carte and thali service for staying guests, morning to late night.
              </FeatureRow>
              <FeatureRow index="II" title="Celebration banquets">
                Curated multi-cuisine spreads scaled for wedding guest lists.
              </FeatureRow>
              <FeatureRow index="III" title="Live counters">
                Chef-attended stations — chaat, grills, desserts — that become part of the evening's theatre.
              </FeatureRow>
              <FeatureRow index="IV" title="Private dining">
                A quiet table for two, or a family dinner before the functions begin.
              </FeatureRow>
            </div>
          </div>
        </div>
      </section>

      <SplitSection
        slot={images.homeGallery1}
        eyebrow="Between Functions"
        title="Chai, conversations and long lunches"
        reverse
      >
        <p>
          The quiet hours between wedding functions have their own rituals —
          masala chai at the courtyard kiosk, long family lunches and
          late-evening snacks that keep the celebration going. Our F&B team
          plans these in-between moments as carefully as the banquets.
        </p>
      </SplitSection>

      <CtaBand
        title="Taste the Menu"
        text="Menu tastings are arranged with every confirmed celebration. Enquire to begin planning yours."
      />
    </PageShell>
  );
}
