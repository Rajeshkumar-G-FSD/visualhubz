import { type FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Rocket,
} from 'lucide-react';
import { BRAND_IMAGES, CONTACT_FORM_SERVICES, CONTACT_INFO } from '../data/agencyData';
import { saveContactEnquiry } from '../lib/firebase';
import { ResilientImage } from './ResilientImage';
import { AnimatedHeading, AnimatedSubtitle, TypedLabel } from './AnimatedText';

interface ContactSectionProps {
  selectedService: string;
  selectedBudget: string;
  onServiceChange: (value: string) => void;
  onBudgetChange: (value: string) => void;
}

const SOCIAL_CHANNELS: {
  id: string;
  handle: string;
  hoverGold: boolean;
  href?: string;
}[] = [
  {
    id: 'Instagram',
    handle: CONTACT_INFO.instagramHandle,
    hoverGold: false,
    href: CONTACT_INFO.instagram,
  },
  { id: 'Facebook', handle: 'fb.com/visualhubz', hoverGold: false },
  { id: 'LinkedIn', handle: 'linkedin.com/company/visualhubz', hoverGold: false },
  { id: 'YouTube', handle: 'youtube.com/@visualhubz', hoverGold: true },
  {
    id: 'WhatsApp',
    handle: `${CONTACT_INFO.phone} (Direct Desk)`,
    hoverGold: true,
    href: `https://wa.me/${CONTACT_INFO.whatsappNumber}`,
  },
];

export function ContactSection({
  selectedService,
  selectedBudget,
  onServiceChange,
  onBudgetChange,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [activeSocialNote, setActiveSocialNote] = useState<string | null>(null);

  useEffect(() => {
    if (selectedService || selectedBudget) {
      setSubmitted(false);
    }
  }, [selectedService, selectedBudget]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address (e.g. you@company.com).');
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 8 || digitsOnly.length > 15) {
      setErrorMsg('Please enter a valid phone number with 8 to 15 digits.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setErrorMsg('Please tell us a little about your project (at least 10 characters).');
      return;
    }

    const service = CONTACT_FORM_SERVICES.find((s) => s.value === selectedService);
    setSending(true);
    try {
      await saveContactEnquiry({
        name: trimmedName.slice(0, 80),
        email: trimmedEmail.slice(0, 120),
        phone: trimmedPhone.slice(0, 20),
        company: company.trim().slice(0, 120),
        category: service?.group ?? '',
        service: service?.label ?? selectedService,
        budget: selectedBudget,
        message: trimmedMessage.slice(0, 2000),
      });
    } catch {
      setErrorMsg(
        `Sorry, we couldn't send your enquiry. Please check your connection and try again, or WhatsApp us on ${CONTACT_INFO.phone}.`,
      );
      return;
    } finally {
      setSending(false);
    }

    setSubmitted(true);
    setFullName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="py-section lg:py-section-lg bg-surface-container"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <TypedLabel
              text="START A CONVERSATION"
              className="font-label text-label-sm text-neon-cyan tracking-widest"
            />
            <AnimatedHeading
              text="LET'S BUILD SOMETHING AMAZING TOGETHER."
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
            >
              LET&apos;S BUILD SOMETHING{' '}
              <span className="text-luxury-gold">AMAZING TOGETHER.</span>
            </AnimatedHeading>
            <AnimatedSubtitle
              text="Have a project in mind? Let's discuss your goals and create a digital strategy that takes your business to the next level."
              className="font-body text-body-md text-on-surface-variant"
            />
          </div>

          <div className="rounded-xl overflow-hidden border border-outline-blue">
            <ResilientImage
              src={BRAND_IMAGES.contactWorkspace}
              alt="Visual Hubz consultation lounge"
              fallbackTitle="Visual Hubz Consultation Lounge"
              className="w-full h-52 object-cover"
            />
          </div>

          <div className="flex flex-col gap-gutter-md p-gutter-lg rounded-xl bg-surface border border-outline">
            <div className="flex items-center gap-gutter-md">
              <Mail
                className="w-5 h-5 text-neon-cyan shrink-0"
                aria-hidden="true"
              />
              <div>
                <div className="font-label text-label-sm text-on-surface-variant">
                  EMAIL
                </div>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="font-body text-body-md text-on-surface hover:text-neon-cyan transition-colors duration-state-change"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-gutter-md">
              <Phone
                className="w-5 h-5 text-luxury-gold shrink-0"
                aria-hidden="true"
              />
              <div>
                <div className="font-label text-label-sm text-on-surface-variant">
                  PHONE
                </div>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="font-body text-body-md text-on-surface tabular-nums hover:text-luxury-gold transition-colors duration-state-change"
                >
                  {CONTACT_INFO.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-gutter-md">
              <MapPin
                className="w-5 h-5 text-electric-blue shrink-0"
                aria-hidden="true"
              />
              <div>
                <div className="font-label text-label-sm text-on-surface-variant">
                  LOCATION
                </div>
                <a
                  href={CONTACT_INFO.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  title="Open in Google Maps"
                  className="font-body text-body-md text-on-surface hover:text-luxury-gold transition-colors duration-state-change"
                >
                  {CONTACT_INFO.location}
                </a>
              </div>
            </div>

            <div className="pt-gutter-sm border-t border-outline flex flex-col gap-gutter-sm">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                {SOCIAL_CHANNELS.map((channel) => {
                  const chipClass = `px-gutter-md py-gutter-xs rounded-full bg-surface-container border border-outline font-label text-label-sm text-on-surface-variant transition-colors duration-state-change min-h-[36px] inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${
                    channel.hoverGold
                      ? 'hover:border-luxury-gold hover:text-luxury-gold'
                      : 'hover:border-neon-cyan hover:text-neon-cyan'
                  }`;
                  return channel.href ? (
                    <a
                      key={channel.id}
                      href={channel.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${channel.id} ${channel.handle}`}
                      className={chipClass}
                    >
                      {channel.id}
                    </a>
                  ) : (
                  <button
                    key={channel.id}
                    type="button"
                    aria-label={channel.id}
                    onClick={() =>
                      setActiveSocialNote(
                        `${channel.id}: ${channel.handle} — available Mon–Sat, 10:00–19:00 IST`,
                      )
                    }
                    className={chipClass}
                  >
                    {channel.id}
                  </button>
                  );
                })}
              </div>
              {activeSocialNote && (
                <p className="font-body text-label-sm text-neon-cyan">
                  {activeSocialNote}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-gutter-xl rounded-xl bg-surface border border-outline-blue">
          <form
            id="consultation-form"
            noValidate
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
          >
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-lg text-on-surface">
                Full Name
              </span>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Aarav Mehta"
                className="w-full px-gutter-md py-gutter-md rounded bg-surface-container-high text-on-surface placeholder-on-surface-variant/60 border border-outline focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:outline-none font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-lg text-on-surface">
                Email Address
              </span>
              <div className="relative flex items-center">
                <Mail
                  className="w-5 h-5 absolute left-gutter-md text-neon-cyan pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  inputMode="email"
                  className="w-full pl-12 pr-gutter-md py-gutter-md rounded bg-surface-container-high text-on-surface placeholder-on-surface-variant/60 border border-outline focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:outline-none font-body text-body-md"
                />
              </div>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-lg text-on-surface">
                Phone Number
              </span>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
                inputMode="tel"
                className="w-full px-gutter-md py-gutter-md rounded bg-surface-container-high text-on-surface placeholder-on-surface-variant/60 border border-outline focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:outline-none font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-lg text-on-surface">
                Company Name
              </span>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Your Brand / Company"
                className="w-full px-gutter-md py-gutter-md rounded bg-surface-container-high text-on-surface placeholder-on-surface-variant/60 border border-outline focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:outline-none font-body text-body-md"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-lg text-on-surface">
                Select Your Service
              </span>
              <select
                value={selectedService}
                onChange={(e) => onServiceChange(e.target.value)}
                className="w-full px-gutter-md py-gutter-md rounded bg-surface-container-high text-on-surface border border-outline focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:outline-none font-body text-body-md"
              >
                {CONTACT_FORM_SERVICES.map((option, index) => (
                  <option key={option.value} value={option.value}>
                    {String(index + 1).padStart(2, '0')}. {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-lg text-on-surface">
                Project Budget
              </span>
              <select
                value={selectedBudget}
                onChange={(e) => onBudgetChange(e.target.value)}
                className="w-full px-gutter-md py-gutter-md rounded bg-surface-container-high text-on-surface border border-outline focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:outline-none font-body text-body-md"
              >
                <option value="9999">₹9,999 – ₹19,999 (Starter)</option>
                <option value="19999">₹19,999 – ₹29,999 (Business)</option>
                <option value="29999">
                  ₹29,999+ (Enterprise / Retainer)
                </option>
              </select>
            </label>

            <label className="sm:col-span-2 flex flex-col gap-gutter-xs">
              <span className="font-body text-label-lg text-on-surface">
                Message
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your brand, goals, and timeline..."
                className="w-full px-gutter-md py-gutter-md rounded bg-surface-container-high text-on-surface placeholder-on-surface-variant/60 border border-outline focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:outline-none font-body text-body-md"
              />
            </label>

            {errorMsg && (
              <div
                role="alert"
                className="sm:col-span-2 p-gutter-md rounded-lg bg-surface-container border border-luxury-gold text-on-surface flex items-center gap-gutter-sm"
              >
                <AlertCircle
                  className="w-5 h-5 text-luxury-gold shrink-0"
                  aria-hidden="true"
                />
                <span className="font-body text-body-md">{errorMsg}</span>
              </div>
            )}

            <div className="sm:col-span-2 pt-gutter-sm">
              <button
                type="submit"
                disabled={sending}
                className="w-full disabled:opacity-60 disabled:cursor-wait inline-flex items-center justify-center gap-gutter-sm px-gutter-md sm:px-gutter-xl py-gutter-md rounded bg-accent text-on-accent border border-luxury-gold hover:opacity-90 transition-opacity duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luxury-gold"
              >
                <Rocket
                  className="w-5 h-5 shrink-0"
                  aria-hidden="true"
                />
                <span className="font-body text-label-sm sm:text-label-lg">
                  {sending ? 'SENDING…' : "LET'S TALK ABOUT YOUR PROJECT"}
                </span>
              </button>
            </div>
          </form>

          {submitted && (
            <div
              role="status"
              className="mt-gutter-md p-gutter-md rounded-lg bg-surface-container border border-success text-on-surface flex items-center gap-gutter-sm"
            >
              <CheckCircle2
                className="w-5 h-5 text-success shrink-0"
                aria-hidden="true"
              />
              <span className="font-body text-body-md">
                Thank you! Your inquiry has been received. Our strategy team
                will reach out within 24 hours.
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
