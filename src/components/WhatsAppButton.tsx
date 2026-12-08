import { MessageCircle } from 'lucide-react';
import { site } from '@/config/site';

/** Floating WhatsApp contact button available across the entire site. */
export default function WhatsAppButton() {
  const href = `${site.whatsappUrl}?text=${encodeURIComponent(
    `Hello ${site.name}, I would like to enquire about hosting an event and confirming dates/pricing.`,
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-champagne-400/30 bg-[#1F6E43] text-ivory-100 shadow-xl shadow-black/35 transition-all duration-500 ease-luxe hover:scale-110 hover:bg-[#258a53] sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-6 w-6" strokeWidth={1.8} />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap border border-champagne-500/30 bg-charcoal-950 px-3.5 py-1.5 font-body text-[11px] tracking-wide text-ivory-100 opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 md:block">
        WhatsApp · {site.phone}
      </span>
    </a>
  );
}
