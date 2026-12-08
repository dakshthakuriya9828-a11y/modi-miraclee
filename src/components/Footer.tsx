import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, RotateCcw } from 'lucide-react';
import { site } from '@/config/site';

const cols = [
  {
    title: 'The Resort',
    links: [
      { to: '/', label: 'Home' },
      { to: '/about', label: 'About Modi Miracle Resort' },
      { to: '/our-story', label: 'Our Story' },
      { to: '/experiences', label: 'Luxury Experiences' },
      { to: '/amenities', label: 'Amenities & Facilities' },
      { to: '/venue-capacity', label: 'Capacity & Layout' },
      { to: '/gallery', label: 'Photography Gallery' },
    ],
  },
  {
    title: 'Venues & Events',
    links: [
      { to: '/wedding-venues', label: 'Wedding Venues' },
      { to: '/venues/banquet-hall', label: 'Banquet Hall' },
      { to: '/venues/wedding-garden', label: 'Wedding Garden' },
      { to: '/decor-ambience', label: 'Decorations & Ambience' },
      { to: '/weddings', label: 'Wedding Celebrations' },
      { to: '/destination-weddings', label: 'Destination Weddings' },
      { to: '/corporate-events', label: 'Corporate Events' },
    ],
  },
  {
    title: 'Planning & Contact',
    links: [
      { to: '/private-celebrations', label: 'Birthday & Private Events' },
      { to: '/wedding-packages', label: 'Wedding Packages' },
      { to: '/pricing', label: 'Pricing & Cost Info' },
      { to: '/faq', label: 'Frequently Asked Questions' },
      { to: '/enquiry', label: 'Enquiry & Booking' },
      { to: '/contact', label: 'Contact Us' },
    ],
  },
];

export default function Footer({ onReplayIntro }: { onReplayIntro?: () => void }) {
  return (
    <footer className="relative overflow-hidden bg-charcoal-950 pb-24 pt-20 text-ivory-100 md:pb-12">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne-500/60 to-transparent" />
      <div className="container-luxe">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_2fr]">
          <div>
            <Link to="/" className="inline-block">
              <p className="font-crest text-2xl tracking-[0.12em] text-ivory-100">Modi Miracle Resort</p>
              <p className="mt-1 font-body text-[10px] uppercase tracking-widest2 text-champagne-500">
                Jaipur · Rajasthan · India
              </p>
            </Link>
            <p className="mt-5 max-w-sm font-body text-sm font-light leading-relaxed text-ivory-100/65">
              {site.tagline}. Banquet Hall &amp; open-air Wedding Garden accommodating
              approximately 5,000 guests across sitting and standing arrangements.
            </p>
            <div className="mt-7 space-y-3">
              <a
                href={site.phoneHref}
                className="flex items-center gap-3 text-sm text-ivory-100/85 transition-colors hover:text-champagne-400"
              >
                <Phone className="h-4 w-4 text-champagne-500" /> {site.phone}
              </a>
              <a
                href={site.emailHref}
                className="flex items-center gap-3 text-sm text-ivory-100/85 transition-colors hover:text-champagne-400"
              >
                <Mail className="h-4 w-4 text-champagne-500" /> {site.email}
              </a>
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-ivory-100/85 transition-colors hover:text-champagne-400"
              >
                <MessageCircle className="h-4 w-4 text-champagne-500" /> WhatsApp: {site.phone}
              </a>
              <p className="flex items-center gap-3 text-sm text-ivory-100/70">
                <MapPin className="h-4 w-4 shrink-0 text-champagne-500" /> {site.address}
              </p>
            </div>

            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="mt-7 inline-flex items-center gap-2 border border-champagne-500/30 px-4 py-2 font-body text-[10px] uppercase tracking-widest2 text-champagne-400 transition-colors hover:border-champagne-400 hover:bg-champagne-500/10"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Replay Royal Invitation
              </button>
            )}
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {cols.map((col) => (
              <div key={col.title}>
                <p className="eyebrow mb-5 !text-champagne-400">{col.title}</p>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.to}>
                      <Link
                        to={l.to}
                        className="font-body text-sm font-light text-ivory-100/70 transition-colors duration-300 hover:text-champagne-400"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-ivory-100/10 pt-8 text-center md:flex md:items-center md:justify-between md:text-left">
          <p className="font-body text-[11px] tracking-wide text-ivory-100/50">
            © {new Date().getFullYear()} {site.name}, {site.location}. All rights reserved.
          </p>
          <p className="mt-2 font-body text-[11px] tracking-wide text-ivory-100/45 md:mt-0">
            Indicative pricing &amp; event arrangements must be confirmed directly with the resort.
          </p>
        </div>
      </div>
    </footer>
  );
}
