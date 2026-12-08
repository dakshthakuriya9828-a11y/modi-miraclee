import { useState } from 'react';
import { Play, Pause } from 'lucide-react';
import { PageHero, SplitSection, CtaBand } from '@/components/Sections';
import Reveal, { SplitHeading, StaggerGroup } from '@/components/Reveal';
import PageShell from '@/components/PageShell';
import PlaceholderImage from '@/components/PlaceholderImage';
import { filmSlots, images, type ImageSlot } from '@/config/site';

/**
 * Films page — video slots are placeholders. To publish a film, set the
 * slot's image to a poster frame and host the video file/embed, then wire
 * the play button to it. No fake players are shown meanwhile.
 */
const films: (ImageSlot & { duration: string })[] = [
  { ...filmSlots[0], duration: '—' },
  { ...filmSlots[1], duration: '—' },
  { ...filmSlots[2], duration: '—' },
];

export default function FilmsPage() {
  const [note, setNote] = useState<string | null>(null);

  return (
    <PageShell
      title="Films & Experiences | Video Gallery | Modi Miracle Resort, Jaipur"
      description="Films from Modi Miracle Resort — wedding highlights and venue walkthroughs. Videos will be published as they are produced."
    >
      <PageHero
        slot={filmSlots[0]}
        eyebrow="Films & Experiences"
        title="The Resort in Motion"
        subtitle="Wedding films and venue walkthroughs — published here as they are produced with our couples."
      />

      <section className="py-20 md:py-28">
        <div className="container-luxe">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <SplitHeading
              text="Coming soon — and worth the wait"
              className="mx-auto font-display text-4xl font-light text-charcoal-900 md:text-5xl"
            />
            <Reveal delay={0.2} variant="fade">
              <p className="mt-5 font-body text-sm font-light leading-relaxed text-charcoal-700 md:text-base">
                We are currently producing the resort&apos;s first films with
                real celebrations. Rather than show you someone else&apos;s
                wedding, we will publish these the moment they are ready.
              </p>
            </Reveal>
          </div>

          <StaggerGroup className="grid gap-8 md:grid-cols-3">
            {films.map((f) => (
              <Reveal key={f.id} className="group">
                <button
                  onClick={() =>
                    setNote(
                      'This film is in production — real resort footage will be published here soon.',
                    )
                  }
                  className="relative block w-full overflow-hidden text-left"
                  aria-label={`Play film: ${f.label}`}
                >
                  <PlaceholderImage slot={f} className="aspect-video w-full" />
                  <div className="absolute inset-0 flex items-center justify-center bg-charcoal-950/30 transition-colors duration-500 group-hover:bg-charcoal-950/50">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-ivory-100/50 bg-charcoal-950/60 text-ivory-100 backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:border-champagne-500 group-hover:text-champagne-500">
                      <Play className="ml-1 h-6 w-6" />
                    </span>
                  </div>
                  <span className="absolute bottom-3 right-3 bg-charcoal-950/80 px-2.5 py-1 font-body text-[10px] tracking-widest2 text-ivory-100/80">
                    {f.duration}
                  </span>
                </button>
                <h3 className="mt-4 font-display text-xl font-medium text-charcoal-900">{f.label}</h3>
              </Reveal>
            ))}
          </StaggerGroup>

          {note && (
            <Reveal variant="fade" className="mx-auto mt-10 max-w-xl border border-champagne-600/40 bg-beige-100 p-5 text-center">
              <p className="font-body text-sm text-charcoal-700">{note}</p>
              <button
                onClick={() => setNote(null)}
                className="mt-3 flex items-center gap-2 font-body text-[11px] uppercase tracking-widest2 text-champagne-600"
              >
                <Pause className="h-3 w-3" /> Dismiss
              </button>
            </Reveal>
          )}
        </div>
      </section>

      <SplitSection
        slot={images.homeGallery1}
        eyebrow="Your Film"
        title="Your celebration, filmed here"
      >
        <p>
          Every celebration hosted at the resort may work with our recommended
          filmmakers and photographers — teams who already know the light of
          the lawns, the acoustics of the ballroom and the best frame at
          Miracle Falls. Ask our events team for the creative partner list
          when you enquire.
        </p>
      </SplitSection>

      <CtaBand
        title="A Celebration Worth Filming"
        text="Plan an event our cameras — and yours — will love. Enquire with your dates."
      />
    </PageShell>
  );
}
