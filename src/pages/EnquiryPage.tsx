import { Phone, Mail, MessageCircle, MapPin, CheckCircle2 } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { PageHero, Eyebrow } from '@/components/Sections';
import Reveal, { SplitHeading } from '@/components/Reveal';
import EnquiryForm from '@/components/EnquiryForm';
import { images, site, businessFacts } from '@/config/site';

export default function EnquiryPage() {
  return (
    <PageShell
      title="Enquiry & Booking | Modi Miracle Resort, Jaipur"
      description="Submit your wedding or event enquiry for Modi Miracle Resort, Jaipur. Prepare a pre-filled WhatsApp or Email enquiry and confirm dates directly with the resort."
      withCta={false}
    >
      <PageHero
        slot={images.enquiryHero}
        eyebrow="Enquiry & Booking"
        title="Begin Planning Your Celebration"
        subtitle="Fill in your celebration details below to send a structured enquiry directly via WhatsApp or Email to Modi Miracle Resort."
      />

      <section className="py-20 md:py-28">
        <div className="container-luxe grid gap-12 lg:grid-cols-[0.9fr_1.3fr] lg:gap-16">
          <div className="space-y-8">
            <div>
              <Eyebrow>Direct Resort Desk</Eyebrow>
              <SplitHeading
                as="h2"
                text="Speak or message with us directly"
                className="font-display text-4xl font-light text-charcoal-900"
              />
              <p className="mt-4 font-body text-sm font-light leading-relaxed text-charcoal-700">
                When you submit the enquiry form, we prepare a formatted summary
                and open WhatsApp so you can send your details directly — or
                choose Email with one click.
              </p>
            </div>

            <div className="space-y-4 border border-charcoal-900/10 bg-ivory-50 p-6">
              <a
                href={site.phoneHref}
                className="flex items-center gap-3.5 text-sm text-charcoal-900 transition-colors hover:text-champagne-700"
              >
                <Phone className="h-4 w-4 text-champagne-600" />
                <span>
                  <strong className="block font-body text-[10px] uppercase tracking-widest2 text-champagne-700">
                    Call Directly
                  </strong>
                  {site.phone}
                </span>
              </a>

              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 text-sm text-charcoal-900 transition-colors hover:text-champagne-700"
              >
                <MessageCircle className="h-4 w-4 text-[#1F6E43]" />
                <span>
                  <strong className="block font-body text-[10px] uppercase tracking-widest2 text-champagne-700">
                    WhatsApp
                  </strong>
                  {site.phone} (Instant Chat)
                </span>
              </a>

              <a
                href={site.emailHref}
                className="flex items-center gap-3.5 text-sm text-charcoal-900 transition-colors hover:text-champagne-700"
              >
                <Mail className="h-4 w-4 text-champagne-600" />
                <span>
                  <strong className="block font-body text-[10px] uppercase tracking-widest2 text-champagne-700">
                    Email
                  </strong>
                  {site.email}
                </span>
              </a>

              <div className="flex items-center gap-3.5 text-sm text-charcoal-800">
                <MapPin className="h-4 w-4 shrink-0 text-champagne-600" />
                <span>
                  <strong className="block font-body text-[10px] uppercase tracking-widest2 text-champagne-700">
                    Location
                  </strong>
                  {site.address}
                </span>
              </div>
            </div>

            <Reveal className="border border-champagne-600/35 bg-beige-100 p-6">
              <p className="eyebrow">Quick Summary</p>
              <ul className="mt-4 space-y-2.5 font-body text-xs font-light text-charcoal-800">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-700" />
                  <span>Capacity: {businessFacts.capacityTotal} (sitting &amp; standing)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-700" />
                  <span>Banquet Hall Only: ₹99,000 · Wedding Garden Only: Approx. ₹1,50,000</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-700" />
                  <span>1-Day Both: Approx. ₹1,50,000 · 3-Day Destination: Approx. ₹6,00,000</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-700" />
                  <span>3 outdoor washrooms · No separate makeup room · Confirm final terms with resort</span>
                </li>
              </ul>
            </Reveal>
          </div>

          <div>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
