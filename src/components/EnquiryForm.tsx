import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Mail,
  Phone,
  Send,
  Copy,
  Check,
} from 'lucide-react';
import { site } from '@/config/site';
import { getSupabaseClient, type EnquiryInsert } from '@/lib/supabase';

export type EnquiryFormData = {
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  expectedGuests: string;
  preferredVenue: string;
  eventDays: string;
  budget: string;
  message: string;
};

type Errors = Partial<Record<'fullName' | 'phone' | 'email' | 'eventType', string>>;

const eventTypes = [
  'Wedding Celebration',
  'Destination Wedding (Multi-Day)',
  'Engagement / Ring Ceremony',
  'Sangeet / Cocktail & Reception',
  'Corporate Event / Conference',
  'Birthday / Anniversary / Private Party',
];

const venueOptions = [
  'Banquet Hall + Wedding Garden (Combined)',
  'Banquet Hall Only (Indicative ₹99,000)',
  'Wedding Garden Only (Approx. ₹1,50,000)',
  'One-Day Wedding Package (Approx. ₹1,50,000)',
  'Three-Day Destination Package (Approx. ₹6,00,000)',
  'Need Guidance from Resort Team',
];

const budgetOptions = [
  'Around ₹99,000 (Banquet Hall)',
  'Around ₹1,50,000 (Garden / 1-Day Both)',
  '₹2,00,000 – ₹4,00,000',
  'Around ₹6,00,000 (3-Day Destination Package)',
  'Custom / Discuss with Resort',
];

export default function EnquiryForm({
  initialVenue = venueOptions[0],
  initialBudget = budgetOptions[1],
}: {
  initialVenue?: string;
  initialBudget?: string;
}) {
  const [form, setForm] = useState<EnquiryFormData>({
    fullName: '',
    phone: '',
    email: '',
    eventType: eventTypes[0],
    eventDate: '',
    expectedGuests: '',
    preferredVenue: initialVenue,
    eventDays: '1 Day',
    budget: initialBudget,
    message: '',
  });

  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [dbSaved, setDbSaved] = useState<'saved' | 'skipped' | 'failed'>('skipped');
  const [whatsappOpened, setWhatsappOpened] = useState(false);
  const [copied, setCopied] = useState(false);

  const setField = (k: keyof EnquiryFormData) => (e: { target: { value: string } }) =>
    setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const validate = (): boolean => {
    const next: Errors = {};
    if (form.fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (!/^[+\d][\d\s-]{7,16}$/.test(form.phone.trim()))
      next.phone = 'Please enter a valid 10+ digit phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (!form.eventType.trim()) next.eventType = 'Please select an event type.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const formattedMessage = [
    `*New Event Enquiry — ${site.name}*`,
    `• Full Name: ${form.fullName.trim()}`,
    `• Phone: ${form.phone.trim()}`,
    `• Email: ${form.email.trim()}`,
    `• Event Type: ${form.eventType}`,
    `• Preferred Date: ${form.eventDate.trim() || 'To be discussed'}`,
    `• Expected Guests: ${form.expectedGuests.trim() || 'To be discussed'}`,
    `• Preferred Venue / Package: ${form.preferredVenue}`,
    `• Number of Event Days: ${form.eventDays || '1 Day'}`,
    `• Approximate Budget: ${form.budget}`,
    `• Additional Requirements: ${form.message.trim() || 'None specified'}`,
    '',
    'Please share availability and confirm pricing & arrangements.',
  ].join('\n');

  const whatsappHref = `${site.whatsappUrl}?text=${encodeURIComponent(formattedMessage)}`;
  const emailSubject = `Event Enquiry: ${form.eventType} — ${form.fullName.trim() || 'Guest'} | ${site.name}`;
  const emailHref = `mailto:${site.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(
    formattedMessage.replace(/\*/g, ''),
  )}`;

  const saveEnquiry = async (): Promise<'saved' | 'skipped' | 'failed'> => {
    const { client, error } = getSupabaseClient();

    // A missing or invalid configuration is expected on preview deployments and
    // is not a user-facing failure — the visitor still gets WhatsApp and email.
    if (!client) {
      if (import.meta.env.DEV) {
        console.warn(`[enquiry] Supabase unavailable (${error}); skipping database save.`);
      }
      return 'skipped';
    }

    const payload: EnquiryInsert = {
      name: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      event_type: form.eventType,
      event_date: form.eventDate.trim() || null,
      guests: form.expectedGuests.trim() || null,
      message: [
        `Preferred Venue: ${form.preferredVenue}`,
        `Days: ${form.eventDays}`,
        `Budget: ${form.budget}`,
        form.message.trim() ? `Notes: ${form.message.trim()}` : '',
      ]
        .filter(Boolean)
        .join(' | '),
    };

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10_000);
    try {
      const { error: insertError } = await client.from('enquiries').insert(payload).abortSignal(controller.signal);
      return insertError ? 'failed' : 'saved';
    } catch {
      return 'failed';
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting || !validate()) return;
    setSubmitting(true);
    setSubmitted(true);

    // Open WhatsApp synchronously, while still inside the user gesture, so the
    // browser does not treat it as a blocked popup. The return value is the only
    // reliable signal that a window actually opened, so the confirmation copy
    // only claims WhatsApp launched when this succeeds.
    let opened = false;
    try {
      const win = window.open(whatsappHref, '_blank');
      if (win) {
        win.opener = null;
        opened = true;
      }
    } catch {
      opened = false;
    }
    setWhatsappOpened(opened);

    const savedState = await saveEnquiry();
    setDbSaved(savedState);
    setSubmitting(false);
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage.replace(/\*/g, ''));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (submitted) {
    return (
      <div className="border border-champagne-600/40 bg-ivory-50 p-7 md:p-10">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="mt-1 h-8 w-8 shrink-0 text-champagne-600" strokeWidth={1.5} />
          <div>
            <p className="eyebrow">Enquiry Prepared</p>
            <h3 className="mt-1 font-display text-3xl font-light text-charcoal-900">
              Thank you, {form.fullName.split(' ')[0]}
            </h3>
            <p role="status" className="mt-3 font-body text-sm font-light leading-relaxed text-charcoal-700">
              {submitting
                ? 'Saving your enquiry. You can also send the prepared details below.'
                : dbSaved === 'saved'
                  ? 'Your enquiry has been saved to our reservation records.'
                  : 'We couldn’t confirm a save to our records. Please send the prepared details below.'}
            </p>
            <p className="mt-2 font-body text-sm font-light leading-relaxed text-charcoal-700">
              {whatsappOpened
                ? 'A WhatsApp window was opened with your enquiry pre-filled — press Send there to reach our team directly, or use Email instead.'
                : 'Use “Open WhatsApp Message” below or send the enquiry by email.'}
            </p>
          </div>
        </div>

        <div className="mt-6 border border-charcoal-900/10 bg-beige-100/70 p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-body text-[10px] uppercase tracking-widest2 text-charcoal-700">
              Prepared Enquiry Summary
            </span>
            <button
              type="button"
              onClick={copySummary}
              className="inline-flex items-center gap-1.5 font-body text-[11px] uppercase tracking-wider text-champagne-700 hover:text-charcoal-950"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-body text-xs leading-relaxed text-charcoal-800">
            {formattedMessage.replace(/\*/g, '')}
          </pre>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 bg-[#1F6E43] px-6 py-3.5 font-body text-xs uppercase tracking-widest2 text-ivory-100 transition-colors hover:bg-[#258a53]"
          >
            <MessageCircle className="h-4 w-4" /> Open WhatsApp Message
          </a>
          <a
            href={emailHref}
            className="inline-flex flex-1 items-center justify-center gap-2 border border-charcoal-900 bg-charcoal-900 px-6 py-3.5 font-body text-xs uppercase tracking-widest2 text-ivory-100 transition-colors hover:bg-champagne-600 hover:border-champagne-600 hover:text-charcoal-950"
          >
            <Mail className="h-4 w-4" /> Send via Email
          </a>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-charcoal-900/10 pt-5 text-xs text-charcoal-700">
          <a href={site.phoneHref} className="inline-flex items-center gap-1.5 hover:text-champagne-700">
            <Phone className="h-3.5 w-3.5 text-champagne-600" /> Direct Call: {site.phone}
          </a>
          <button
            type="button"
            disabled={submitting}
            onClick={() => setSubmitted(false)}
            className="font-body text-[11px] uppercase tracking-widest2 text-champagne-700 underline-offset-4 hover:underline disabled:opacity-60"
          >
            Edit Enquiry Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-charcoal-900/10 bg-ivory-50 p-7 shadow-[0_20px_60px_rgba(28,26,23,0.06)] md:p-10"
    >
      <div className="mb-8 border-b border-charcoal-900/10 pb-5">
        <p className="eyebrow">Reservation &amp; Event Request</p>
        <h3 className="mt-2 font-display text-3xl font-light text-charcoal-900">
          Share Your Celebration Details
        </h3>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="field-label">Full Name *</label>
          <input
            id="fullName"
            className="field"
            value={form.fullName}
            onChange={setField('fullName')}
            placeholder="Your full name"
          />
          {errors.fullName && <FieldError msg={errors.fullName} />}
        </div>

        <div>
          <label htmlFor="phone" className="field-label">Phone Number *</label>
          <input
            id="phone"
            type="tel"
            className="field"
            value={form.phone}
            onChange={setField('phone')}
            placeholder="+91 98XXXXXXXX"
          />
          {errors.phone && <FieldError msg={errors.phone} />}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="email" className="field-label">Email Address *</label>
          <input
            id="email"
            type="email"
            className="field"
            value={form.email}
            onChange={setField('email')}
            placeholder="you@example.com"
          />
          {errors.email && <FieldError msg={errors.email} />}
        </div>

        <div>
          <label htmlFor="eventType" className="field-label">Event Type *</label>
          <select
            id="eventType"
            className="field"
            value={form.eventType}
            onChange={setField('eventType')}
          >
            {eventTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {errors.eventType && <FieldError msg={errors.eventType} />}
        </div>

        <div>
          <label htmlFor="eventDate" className="field-label">Preferred Event Date</label>
          <input
            id="eventDate"
            type="date"
            className="field"
            value={form.eventDate}
            onChange={setField('eventDate')}
          />
        </div>

        <div>
          <label htmlFor="expectedGuests" className="field-label">Number of Expected Guests</label>
          <input
            id="expectedGuests"
            className="field"
            value={form.expectedGuests}
            onChange={setField('expectedGuests')}
            placeholder="e.g. 800 – 5,000 guests"
          />
        </div>

        <div>
          <label htmlFor="eventDays" className="field-label">Number of Event Days</label>
          <select
            id="eventDays"
            className="field"
            value={form.eventDays}
            onChange={setField('eventDays')}
          >
            <option value="1 Day">1 Day</option>
            <option value="2 Days">2 Days</option>
            <option value="3 Days (Destination Package)">3 Days (Destination Package)</option>
            <option value="4+ Days / Custom">4+ Days / Custom</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="preferredVenue" className="field-label">Preferred Venue / Package</label>
          <select
            id="preferredVenue"
            className="field"
            value={form.preferredVenue}
            onChange={setField('preferredVenue')}
          >
            {venueOptions.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="budget" className="field-label">Approximate Budget</label>
          <select
            id="budget"
            className="field"
            value={form.budget}
            onChange={setField('budget')}
          >
            {budgetOptions.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="field-label">Additional Requirements or Message</label>
          <textarea
            id="message"
            rows={4}
            className="field resize-none"
            value={form.message}
            onChange={setField('message')}
            placeholder="Tell us about your ceremony timings, decor preferences, or questions..."
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-solid mt-7 w-full justify-center py-4 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? 'Preparing Enquiry...' : 'Submit Enquiry'} <Send className="h-4 w-4" />
      </button>

      <div className="mt-4 flex flex-col items-center justify-between gap-2 text-center text-[11px] text-charcoal-700/75 sm:flex-row sm:text-left">
        <span>Opens pre-filled WhatsApp enquiry with Email fallback.</span>
        <a href={emailHref} className="font-medium text-champagne-700 hover:underline">
          Or email {site.email} directly
        </a>
      </div>
    </form>
  );
}

function FieldError({ msg }: { msg: string }) {
  return (
    <p className="mt-1.5 flex items-center gap-1.5 font-body text-xs text-royal-800">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {msg}
    </p>
  );
}
