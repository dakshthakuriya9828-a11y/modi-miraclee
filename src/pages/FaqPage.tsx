import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { PageHero, Eyebrow } from '@/components/Sections';
import { SplitHeading } from '@/components/Reveal';
import { images, site } from '@/config/site';

const faqs = [
  {
    q: 'What is the total guest capacity of Modi Miracle Resort?',
    a: 'Modi Miracle Resort accommodates approximately 5,000 guests across combined sitting and standing arrangements, utilising the indoor Banquet Hall and expansive open-air Wedding Garden.',
  },
  {
    q: 'What are the indicative prices for the Banquet Hall and Wedding Garden?',
    a: 'Indicative venue pricing is ₹99,000 for the Banquet Hall only, approximately ₹1,50,000 for the Wedding Garden only, approximately ₹1,50,000 for a one-day wedding package including both spaces, and approximately ₹6,00,000 for a three-day destination wedding package. All prices and arrangements must be confirmed directly with the resort.',
  },
  {
    q: 'Is there a separate makeup room for the bride or artists?',
    a: 'No. We want families to plan transparently: Modi Miracle Resort does not have a separate makeup room on site. We recommend completing bridal styling prior to arrival or confirming alternative arrangements directly with our team.',
  },
  {
    q: 'How many washrooms are available on the property?',
    a: 'There are three outdoor washrooms available on the property grounds. For ultra-large gatherings close to 5,000 guests, please discuss any supplementary event arrangements during booking.',
  },
  {
    q: 'Can we book both the Banquet Hall and Wedding Garden together?',
    a: 'Yes. Our One-Day Wedding Package (approximately ₹1,50,000) and Three-Day Destination Wedding Package (approximately ₹6,00,000) include access to both the Banquet Hall and Wedding Garden. Exact timings and inclusions are confirmed upon enquiry.',
  },
  {
    q: 'Do you host corporate events, birthdays, and private celebrations?',
    a: 'Yes. Alongside weddings, both the Banquet Hall and Wedding Garden are available for corporate conferences, product launches, milestone birthdays, anniversaries, and engagement ceremonies.',
  },
  {
    q: 'How do I check date availability and confirm my booking?',
    a: `Submit our Enquiry Form, message us directly on WhatsApp (+91 7062099110), call ${site.phone}, or email ${site.email}. Our team will confirm date availability, exact tariff, and event arrangements with you directly.`,
  },
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <PageShell
      title="Frequently Asked Questions | Modi Miracle Resort, Jaipur"
      description="Answers to common questions about Modi Miracle Resort — 5,000 guest capacity, pricing packages, three outdoor washrooms, makeup room policy, and booking confirmation."
    >
      <PageHero
        slot={images.faqHero}
        eyebrow="Frequently Asked Questions"
        title="Everything You Need to Know Before Booking"
        subtitle="Clear, straightforward answers on capacity, pricing estimates, facilities, and how to confirm your dates."
      />

      <section className="py-20 md:py-28">
        <div className="container-luxe max-w-4xl">
          <div className="mb-12">
            <Eyebrow>Questions &amp; Answers</Eyebrow>
            <SplitHeading
              as="h2"
              text="Transparent answers for families & planners"
              className="font-display text-4xl font-light text-charcoal-900 md:text-5xl"
            />
          </div>

          <div className="border-t border-charcoal-900/15">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="border-b border-charcoal-900/15">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-display text-2xl font-normal text-charcoal-900">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-champagne-600 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 font-body text-sm font-light leading-relaxed text-charcoal-700 md:text-base">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border border-charcoal-900/10 bg-beige-100 p-7">
            <div>
              <h3 className="font-display text-2xl text-charcoal-900">
                Have a specific question about your wedding date?
              </h3>
              <p className="mt-1 font-body text-sm font-light text-charcoal-700">
                Reach out directly on WhatsApp, phone, or email for personalised answers.
              </p>
            </div>
            <Link to="/enquiry" className="btn-solid">
              Ask the Resort <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
