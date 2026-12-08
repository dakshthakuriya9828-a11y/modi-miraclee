import { PageHero, SplitSection, FeatureRow, CtaBand } from '@/components/Sections';
import Reveal, { SplitHeading } from '@/components/Reveal';
import PageShell from '@/components/PageShell';
import PlaceholderImage from '@/components/PlaceholderImage';
import { images } from '@/config/site';

export default function ArchitecturePage() {
  return (
    <PageShell
      title="Resort Architecture | Modi Miracle Resort, Jaipur"
      description="The architecture of Modi Miracle Resort — Rajasthani craft, cinematic light and venues composed like film sets."
    >
      <PageHero
        slot={images.architectureHero}
        eyebrow="Design & Architecture"
        title="Built for the Golden Hour"
        subtitle="Every wall, arch and water channel placed with light and photography in mind."
      />

      <SplitSection
        slot={images.architectureDetail}
        eyebrow="The Language"
        title="Rajasthan, rewritten for celebrations"
      >
        <p>
          The resort speaks the visual language of royal Rajasthan — scalloped
          arches, hand-cut jali screens, warm sandstone and deep courtyards —
          but every element is scaled for modern celebration: wide collonades
          for baraat processions, service corridors hidden from guest sight
          lines, and sight lines deliberately opened toward the lawns and the
          waterfall.
        </p>
      </SplitSection>

      <section className="bg-charcoal-950 py-20 md:py-28">
        <div className="container-luxe grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="mask" duration={1.3}>
            <PlaceholderImage slot={images.homeBallroom} className="aspect-[4/3] w-full" parallax />
          </Reveal>
          <div>
            <Reveal variant="fade" className="mb-5 flex items-center gap-4">
              <span className="divider-gold" />
              <span className="eyebrow !text-champagne-400">Principles</span>
            </Reveal>
            <SplitHeading
              text="Four architectural principles"
              className="mb-4 font-display text-4xl font-light text-ivory-100 md:text-5xl"
            />
            <div className="border-t border-ivory-100/10 [&_h3]:text-ivory-100 [&_p]:text-ivory-100/60 [&_span]:text-champagne-500 [&_.border-t]:border-ivory-100/10">
              <FeatureRow index="I" title="Light before decoration">
                Venues are oriented and glazed around natural light first; artificial lighting is layered to continue the story after dark.
              </FeatureRow>
              <FeatureRow index="II" title="Many stages, one stagecraft">
                Ballroom, lawns and waterfall share a single material palette, so celebrations can move between them without breaking the mood.
              </FeatureRow>
              <FeatureRow index="III" title="Privacy by design">
                Guest wings, service routes and celebration spaces are separated, keeping family moments private and logistics invisible.
              </FeatureRow>
              <FeatureRow index="IV" title="Craft, at scale">
                Local stonework, jali and metalwork commissioned at architectural scale — ornament with a structural role.
              </FeatureRow>
            </div>
          </div>
        </div>
      </section>

      <SplitSection
        slot={images.homeLawns}
        eyebrow="The Grounds"
        title="Landscape as a venue"
        reverse
      >
        <p>
          The outdoors is treated as architecture too. Lawns are level,
          shadow-free and framed for aerial photography; pathways are lit for
          evening processions; and the Miracle Falls cascade anchors the
          garden axis, giving every outdoor function a cinematic backdrop.
        </p>
      </SplitSection>

      <CtaBand
        title="Tour the Architecture"
        text="Walk the colonnades, lawns and ballroom with our events team — and picture your celebration in each frame."
      />
    </PageShell>
  );
}
