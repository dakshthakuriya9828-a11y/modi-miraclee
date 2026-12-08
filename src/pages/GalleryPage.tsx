import { useCallback, useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import PageShell from '@/components/PageShell';
import PlaceholderImage from '@/components/PlaceholderImage';
import Reveal, { SplitHeading } from '@/components/Reveal';
import { PageHero, Eyebrow } from '@/components/Sections';
import { allPhotos, images, type ImageCategory } from '@/config/site';

const filters: ('All' | ImageCategory)[] = [
  'All',
  'Resort & Lawns',
  'Banquet Hall',
  'Stages & Mandaps',
  'Celebrations & Entries',
  'Ambience & Details',
];

export default function GalleryPage() {
  const [filter, setFilter] = useState<'All' | ImageCategory>('All');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const visible = allPhotos.filter((p) => filter === 'All' || p.category === filter);
  const isOpen = lightbox !== null && visible[lightbox] !== undefined;

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setLightbox((cur) => {
        if (cur === null || visible.length === 0) return cur;
        return (cur + dir + visible.length) % visible.length;
      }),
    [visible.length],
  );

  // Focus management: move focus into the dialog on open, keep Tab / Shift+Tab
  // inside it, and return focus to the thumbnail that opened it on close.
  useEffect(() => {
    if (!isOpen) return;

    openerRef.current = openerRef.current ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusable = (): HTMLElement[] => {
      const dialog = dialogRef.current;
      if (!dialog) return [];
      const nodes = dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      return Array.from(nodes).filter((el) => el.offsetParent !== null || el === document.activeElement);
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
        return;
      }
      if (event.key !== 'Tab') return;

      const items = focusable();
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      const inside = dialogRef.current?.contains(active) ?? false;

      if (event.shiftKey) {
        if (!inside || active === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (!inside || active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    closeButtonRef.current?.focus();
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      const opener = openerRef.current;
      openerRef.current = null;
      if (opener && document.contains(opener)) opener.focus();
    };
  }, [isOpen, close, step]);

  return (
    <PageShell
      title="Wedding Photography Gallery | Modi Miracle Resort, Jaipur"
      description="Browse all 26 original photographs of Modi Miracle Resort — the Banquet Hall, Wedding Garden, grand stages, mandaps, baraat entries, and floral ambience."
    >
      <PageHero
        slot={images.venuesHero}
        eyebrow={`Original Visual Archive · ${allPhotos.length} Photographs`}
        title="Wedding Photography Gallery"
        subtitle="Every image in this archive comes directly from Modi Miracle Resort's original collection — click any frame to inspect in full screen."
      />

      <section className="py-16 md:py-24">
        <div className="container-luxe">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <Eyebrow>Filter by Space &amp; Moment</Eyebrow>
            <SplitHeading
              as="h2"
              text="The Resort Through Real Photographs"
              className="mx-auto font-display text-4xl font-light text-charcoal-900 md:text-5xl"
            />
          </div>

          <Reveal variant="fade" className="mb-12 flex flex-wrap justify-center gap-2.5">
            {filters.map((f) => {
              const count = f === 'All' ? allPhotos.length : allPhotos.filter((p) => p.category === f).length;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    setFilter(f);
                    setLightbox(null);
                  }}
                  className={`border px-4 py-2 font-body text-[11px] uppercase tracking-widest2 transition-all duration-300 ${
                    filter === f
                      ? 'border-champagne-600 bg-champagne-600 text-ivory-50'
                      : 'border-charcoal-900/20 bg-ivory-50 text-charcoal-700 hover:border-champagne-600'
                  }`}
                >
                  {f} ({count})
                </button>
              );
            })}
          </Reveal>

          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
            {visible.map((p, i) => (
              <div key={p.id} className="break-inside-avoid">
                <button
                  type="button"
                  onClick={(event) => {
                    openerRef.current = event.currentTarget;
                    setLightbox(i);
                  }}
                  className="group relative block w-full overflow-hidden border border-charcoal-900/10 bg-charcoal-950 text-left"
                  aria-label={`Inspect photograph: ${p.label}`}
                >
                  <PlaceholderImage
                    slot={p}
                    className={`w-full transition-transform duration-700 ease-luxe group-hover:scale-105 ${
                      p.orientation === 'landscape' ? 'aspect-[4/3]' : 'aspect-[3/4]'
                    }`}
                  />
                  <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/20 to-transparent p-5 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                    <div className="flex justify-end">
                      <span className="inline-flex h-9 w-9 items-center justify-center border border-ivory-100/30 bg-charcoal-950/60 text-ivory-100">
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>
                    <div>
                      <p className="font-body text-[10px] uppercase tracking-widest2 text-champagne-400">
                        {p.category}
                      </p>
                      <p className="mt-1 font-display text-xl text-ivory-100">{p.label}</p>
                      <p className="mt-1 font-body text-xs font-light text-ivory-100/75">
                        {p.caption}
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {isOpen && lightbox !== null && visible[lightbox] && (
        <div
          ref={dialogRef}
          tabIndex={-1}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-charcoal-950/95 p-4 backdrop-blur-md focus:outline-none"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery lightbox"
        >
          <button
            type="button"
            ref={closeButtonRef}
            onClick={close}
            className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center border border-ivory-100/25 bg-charcoal-950/70 text-ivory-100 transition-colors hover:border-champagne-400 hover:text-champagne-400"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute left-3 top-1/2 z-20 -translate-y-1/2 border border-ivory-100/25 bg-charcoal-950/75 p-3 text-ivory-100 transition-colors hover:border-champagne-400 hover:text-champagne-400 md:left-8"
            aria-label="Previous photograph"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-4xl flex-col items-center"
          >
            <img
              src={visible[lightbox].image}
              alt={visible[lightbox].label}
              className="max-h-[72vh] w-auto max-w-full border border-champagne-500/25 object-contain shadow-2xl"
            />
            <div className="mt-4 text-center">
              <p className="font-body text-[10px] uppercase tracking-widest2 text-champagne-400">
                {visible[lightbox].category} · {lightbox + 1} / {visible.length}
              </p>
              <p className="mt-1 font-display text-2xl text-ivory-100">
                {visible[lightbox].label}
              </p>
              <p className="mt-1 max-w-xl font-body text-xs font-light text-ivory-100/75">
                {visible[lightbox].caption}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute right-3 top-1/2 z-20 -translate-y-1/2 border border-ivory-100/25 bg-charcoal-950/75 p-3 text-ivory-100 transition-colors hover:border-champagne-400 hover:text-champagne-400 md:right-8"
            aria-label="Next photograph"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </PageShell>
  );
}
