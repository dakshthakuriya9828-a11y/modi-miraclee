import { Phone, Mail, MapPin, MessageCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageShell from '@/components/PageShell';
import { PageHero, Eyebrow } from '@/components/Sections';
import Reveal, { SplitHeading, StaggerGroup } from '@/components/Reveal';
import PlaceholderImage from '@/components/PlaceholderImage';
import EnquiryForm from '@/components/EnquiryForm';
import { site, images, businessFacts } from '@/config/site';

export default function ContactPage() {
  return (
    <PageShell
      title="Contact Us | Modi Miracle Resort, Jaipur"
      description="Contact Modi Miracle Resort in Jaipur — call +91 7062099110, email modimiracle@gmail.com, message on WhatsApp, or submit an event enquiry."
      withCta={false}
    >
      <PageHero
        slot={images.contactHero}
        eyebrow="Contact Us"
        title="We Would Love to Welcome Your Family"
        subtitle="Call, WhatsApp, or email Modi Miracle Resort directly to check dates, schedule a tour, and confirm celebration arrangements."
      />

      <section className="py-20 md:py-28">
        <div className="container-luxe">
          <StaggerGroup className="mb-16 grid gap-6 md:grid-cols-3">
            <a
              href={site.phoneHref}
              className="card-editorial flex flex-col justify-between p-7"
            >
              <div>
                <Phone className="h-6 w-6 text-champagne-600" />
                <p className="eyebrow mt-5">Telephone</p>
                <h3 className="mt-2 font-display text-3xl text-charcoal-900">{site.phone}</h3>
              </div>
              <span className="mt-5 inline-flex items-center gap-2 font-body text-[11px] uppercase tracking-widest2 text-champagne-700">
                Tap to Call <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>

            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="card-editorial flex flex-col justify-between p-7"
            >
              <div>
                <MessageCircle className="h-6 w-6 text-[#1F6E43]" />
                <p className="eyebrow mt-5">WhatsApp Desk</p>
                <h3 className="mt-2 font-display text-3xl text-charcoal-900">{site.phone}</h3>
              </div>
              <span className="mt-5 inline-flex items-center gap-2 font-body text-[11px] uppercase tracking-widest2 text-[#1F6E43]">
                Start WhatsApp Chat <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>

            <a
              href={site.emailHref}
              className="card-editorial flex flex-col justify-between p-7"
            >
              <div>
                <Mail className="h-6 w-6 text-champagne-600" />
                <p className="eyebrow mt-5">Email Address</p>
                <h3 className="mt-2 break-all font-display text-2xl text-charcoal-900 sm:text-3xl">
                  {site.email}
                </h3>
              </div>
              <span className="mt-5 inline-flex items-center gap-2 font-body text-[11px] uppercase tracking-widest2 text-champagne-700">
                Compose Email <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </StaggerGroup>

          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.25fr] lg:gap-16">
            <div className="space-y-8">
              <div>
                <Eyebrow>Visit &amp; Inspection</Eyebrow>
                <SplitHeading
                  as="h2"
                  text="Walk the Banquet Hall & Wedding Garden in person"
                  className="font-display text-4xl font-light text-charcoal-900"
                />
                <p className="mt-4 font-body text-sm font-light leading-relaxed text-charcoal-700">
                  We encourage couples and families to experience the scale of
                  Modi Miracle Resort firsthand. Call or message ahead to confirm
                  a convenient date and time for a guided tour.
                </p>
              </div>

              <div className="flex items-start gap-3.5 border border-charcoal-900/10 bg-ivory-50 p-6">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-champagne-600" />
                <div>
                  <p className="eyebrow">Resort Address</p>
                  <p className="mt-1 font-body text-base text-charcoal-900">{site.address}</p>
                  <p className="mt-2 font-body text-xs font-light text-charcoal-700">
                    {businessFacts.pricingDisclaimer}
                  </p>
                </div>
              </div>

              <Reveal variant="mask">
                <PlaceholderImage slot={images.heroHome} className="aspect-[16/10] w-full" />
              </Reveal>

              <div className="flex flex-wrap gap-3">
                <Link to="/pricing" className="btn-luxe-dark">
                  View Pricing Guide
                </Link>
                <Link to="/faq" className="btn-luxe-dark">
                  View FAQs
                </Link>
              </div>
            </div>

            <div>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
