import { PageHero, SplitSection, CtaBand } from '@/components/Sections';
import Reveal, { SplitHeading, StaggerGroup } from '@/components/Reveal';
import PageShell from '@/components/PageShell';
import PlaceholderImage from '@/components/PlaceholderImage';
import { images } from '@/config/site';

/**
 * Room type slots — categories are placeholders to be confirmed with the
 * resort. Do not publish room counts, sizes or rates until verified.
 */
const roomTypes = [
  {
    slot: images.roomsSuite,
    name: 'Bridal Suite',
    text: 'The largest address on the property, reserved for the couple — dressing area, lounge and a private arrival route.',
  },
  {
    slot: images.roomsDetail,
    name: 'Family Rooms',
    text: 'Generous rooms for the couple\'s closest people, placed steps from the main celebration spaces.',
  },
  {
    slot: images.homeRooms,
    name: 'Guest Rooms',
    text: 'Comfortable, quietly styled rooms for the wider guest list — darkened for late nights, bright for slow mornings.',
  },
];

export default function RoomsPage() {
  return (
    <PageShell
      title="Rooms & Stay | Accommodation at Modi Miracle Resort, Jaipur"
      description="Rooms and suites at Modi Miracle Resort — elegant accommodation for wedding families and guests in the heart of Jaipur."
    >
      <PageHero
        slot={images.roomsHero}
        eyebrow="Rooms & Stay"
        title="Stay for Every Guest"
        subtitle="From the bridal suite to the last guest room — a calm, beautiful base for the celebration."
      />

      <section className="py-20 md:py-28">
        <div className="container-luxe">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <SplitHeading
              text="Rest between the revelry"
              className="mx-auto font-display text-4xl font-light text-charcoal-900 md:text-5xl"
            />
            <Reveal delay={0.2}>
              <p className="mt-5 font-body text-sm font-light leading-relaxed text-charcoal-700 md:text-base">
                Weddings run late and begin early. Our rooms are designed for
                exactly that rhythm — deep, quiet sleep between functions and
                bright, generous mornings after. Room categories, counts and
                layouts are confirmed with every enquiry.
              </p>
            </Reveal>
          </div>
          <StaggerGroup className="grid gap-10 md:grid-cols-3">
            {roomTypes.map((r) => (
              <Reveal key={r.name} className="group">
                <div className="overflow-hidden">
                  <PlaceholderImage
                    slot={r.slot}
                    className="aspect-[3/4] w-full transition-transform duration-700 ease-luxe group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-5 font-display text-2xl font-medium text-charcoal-900">{r.name}</h3>
                <p className="mt-2 font-body text-sm font-light leading-relaxed text-charcoal-700">{r.text}</p>
              </Reveal>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <SplitSection
        slot={images.homeGallery3}
        eyebrow="For the Couple"
        title="A wedding morning without the rush"
        reverse
      >
        <p>
          The bridal suite is planned around the wedding morning itself —
          space for hair and makeup teams, natural light for portraits, a
          quiet verandah for first-look moments, and a route to the mandap
          that avoids guest corridors.
        </p>
      </SplitSection>

      <CtaBand
        title="Block Rooms for Your Dates"
        text="Tell us your guest count and dates — we will respond with accommodation options for the whole party."
      />
    </PageShell>
  );
}
