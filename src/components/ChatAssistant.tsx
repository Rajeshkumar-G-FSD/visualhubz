import { Fragment, useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  CalendarDays,
  Check,
  CheckCheck,
  Loader2,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/agencyData';
import { saveBooking, type BookingInput } from '../lib/firebase';

/* ---------- Options ---------- */

// Shown all at once when the chat opens, in this order.
const CATEGORIES = {
  'Our Services': [
    'YouTube Video Shoot & Editing',
    'Video Editing & Reels',
    'Wedding Photography (Pre & Post)',
    'All Ceremony Photography',
    'Product Photoshoots',
    'Photo Frames & Albums',
  ],
  'Digital Marketing': [
    'Social Media Marketing',
    'Search Engine Optimization (SEO)',
    'Google & Meta Ads',
    'Website Design & Development',
    'Graphic Design & Branding',
    'Content & Email Marketing',
  ],
} as const;

type Category = keyof typeof CATEGORIES;

const TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
  '6:00 PM',
];

const NAME_PATTERN = /^[A-Za-z]+(?: [A-Za-z]+)*$/;
const PHONE_PATTERN = /^[6-9]\d{9}$/;
const MAX_DAYS_AHEAD = 60;

/* ---------- Helpers ---------- */

const pad = (n: number) => String(n).padStart(2, '0');
const toISODate = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function dateBounds() {
  const today = new Date();
  const max = new Date();
  max.setDate(max.getDate() + MAX_DAYS_AHEAD);
  return { min: toISODate(today), max: toISODate(max) };
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/** Minutes since midnight for a slot like "2:00 PM". */
function slotMinutes(slot: string) {
  const [, h, m, ap] = slot.match(/(\d+):(\d+) (AM|PM)/)!;
  let hours = Number(h) % 12;
  if (ap === 'PM') hours += 12;
  return hours * 60 + Number(m);
}

function isSlotAvailable(slot: string, dateISO: string) {
  if (dateISO !== toISODate(new Date())) return true;
  const now = new Date();
  // Need at least an hour's notice for same-day meetings.
  return slotMinutes(slot) >= now.getHours() * 60 + now.getMinutes() + 60;
}

const clock = () =>
  new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });

/* ---------- Types ---------- */

type Step =
  | 'service'
  | 'name'
  | 'phone'
  | 'date'
  | 'time'
  | 'confirm'
  | 'saving'
  | 'done';

interface Message {
  id: number;
  from: 'bot' | 'user';
  text: string;
  time: string;
}

/* ---------- Component ---------- */

export function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [step, setStep] = useState<Step>('service');
  const chipsRef = useRef<HTMLDivElement>(null);
  const [typing, setTyping] = useState(false);
  const [data, setData] = useState<Partial<BookingInput>>({});
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const idRef = useRef(0);
  const timers = useRef<number[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const started = useRef(false);

  const push = useCallback((from: Message['from'], text: string) => {
    idRef.current += 1;
    const msg = { id: idRef.current, from, text, time: clock() };
    setMessages((prev) => [...prev, msg]);
  }, []);

  /** Bot replies one bubble at a time with a short typing indicator. */
  const botSay = useCallback(
    (texts: string[], next?: Step) => {
      setTyping(true);
      texts.forEach((text, i) => {
        timers.current.push(
          window.setTimeout(() => {
            push('bot', text);
            if (i === texts.length - 1) {
              setTyping(false);
              if (next) setStep(next);
            }
          }, 550 * (i + 1)),
        );
      });
    },
    [push],
  );

  const start = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setMessages([]);
    setData({});
    setInput('');
    setError('');
    setStep('service');
    botSay(
      [
        "Hi 👋 I'm the Visual Hubz assistant.",
        'I can book a free consultation with our team. Here are all our services — which one do you need?',
      ],
      'service',
    );
  }, [botSay]);

  // Greet the first time the chat is opened.
  useEffect(() => {
    if (open && !started.current) {
      started.current = true;
      start();
    }
  }, [open, start]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Keep the newest message in view — except for the long service list,
  // where we stop at its top so the first services (and heading) show first.
  useEffect(() => {
    const box = scrollRef.current;
    if (!box) return;
    const chipsTop = chipsRef.current?.offsetTop;
    const top =
      step === 'service' && !typing && chipsTop !== undefined
        ? Math.max(0, chipsTop - 160)
        : box.scrollHeight;
    box.scrollTo({ top, behavior: 'smooth' });
  }, [messages, typing, step]);

  // Focus the input when a typed answer is expected.
  useEffect(() => {
    if (open && !typing && ['name', 'phone', 'date'].includes(step)) {
      inputRef.current?.focus();
    }
  }, [open, typing, step]);

  // Escape closes the chat.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  /* ----- Choice handlers ----- */

  const chooseService = (service: string, category: Category) => {
    push('user', service);
    setData((d) => ({ ...d, category, service }));
    botSay(["Perfect. Let's set up your meeting.", 'May I know your name?'], 'name');
  };

  const chooseTime = (time: string) => {
    push('user', time);
    const next = { ...data, time };
    setData(next);
    botSay(
      [
        'Here is your booking summary:',
        `🧾 Service: ${next.service}\n👤 Name: ${next.name}\n📱 WhatsApp: +91 ${next.whatsapp}\n📅 Date: ${formatDate(next.date!)}\n⏰ Time: ${time}`,
        'Shall I confirm this meeting?',
      ],
      'confirm',
    );
  };

  const confirm = async () => {
    push('user', 'Yes, confirm my booking');
    setStep('saving');
    setTyping(true);
    try {
      await saveBooking(data as BookingInput);
      setTyping(false);
      push(
        'bot',
        `✅ Booked! Thank you, ${data.name?.split(' ')[0]}. Our team will message you on WhatsApp at +91 ${data.whatsapp} to confirm your meeting.`,
      );
      setStep('done');
    } catch (err) {
      console.error('Booking save failed', err);
      setTyping(false);
      push(
        'bot',
        "Sorry, I couldn't save your booking just now. Please try again, or message us directly on WhatsApp.",
      );
      setStep('confirm');
    }
  };

  /* ----- Typed answers ----- */

  const onInputChange = (value: string) => {
    setError('');
    if (step === 'name') setInput(value.replace(/[^A-Za-z ]/g, '').replace(/ {2,}/g, ' ').slice(0, 50));
    else if (step === 'phone') setInput(value.replace(/\D/g, '').slice(0, 10));
    else setInput(value);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (typing) return;
    const value = input.trim();

    if (step === 'name') {
      if (value.length < 2 || !NAME_PATTERN.test(value)) {
        setError('Please enter your name using letters only (A–Z).');
        return;
      }
      push('user', value);
      setData((d) => ({ ...d, name: value }));
      setInput('');
      botSay(
        [`Nice to meet you, ${value.split(' ')[0]}! 😊`, "What's your WhatsApp number? (10 digits)"],
        'phone',
      );
    } else if (step === 'phone') {
      if (!PHONE_PATTERN.test(value)) {
        setError('Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9.');
        return;
      }
      push('user', `+91 ${value.slice(0, 5)} ${value.slice(5)}`);
      setData((d) => ({ ...d, whatsapp: value }));
      setInput('');
      botSay(['Which date works best for your meeting?'], 'date');
    } else if (step === 'date') {
      const { min, max } = dateBounds();
      if (!value || value < min || value > max) {
        setError(`Please pick a date between today and the next ${MAX_DAYS_AHEAD} days.`);
        return;
      }
      if (!TIME_SLOTS.some((s) => isSlotAvailable(s, value))) {
        setError('No slots are left today. Please choose another date.');
        return;
      }
      push('user', formatDate(value));
      setData((d) => ({ ...d, date: value }));
      setInput('');
      botSay(['And what time suits you? (IST)'], 'time');
    }
  };

  /* ----- Render helpers ----- */

  const chips = (() => {
    if (typing) return null;
    if (step === 'service') {
      // Every service from every category, grouped under a small heading.
      return (Object.keys(CATEGORIES) as Category[]).flatMap((c) =>
        CATEGORIES[c].map((s) => ({
          label: s,
          group: c,
          onClick: () => chooseService(s, c),
        })),
      );
    }
    if (step === 'time' && data.date) {
      return TIME_SLOTS.map((t) => ({
        label: t,
        disabled: !isSlotAvailable(t, data.date!),
        onClick: () => chooseTime(t),
      }));
    }
    if (step === 'confirm') {
      return [
        { label: '✅ Confirm booking', onClick: confirm },
        { label: '✏️ Start over', onClick: start },
      ];
    }
    return null;
  })();

  const whatsappLink = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    data.name
      ? `Hi Visual Hubz, I'm ${data.name}. I booked a meeting for ${data.service} on ${
          data.date ? formatDate(data.date) : ''
        } at ${data.time ?? ''}.`
      : 'Hi Visual Hubz, I would like to know more about your services.',
  )}`;

  const typedStep = step === 'name' || step === 'phone' || step === 'date';
  const { min, max } = dateBounds();

  return (
    <>
      {/* Floating launcher */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close chat assistant' : 'Chat with us on WhatsApp assistant'}
        aria-expanded={open}
        aria-controls="chat-assistant"
        className="fixed bottom-gutter-lg right-gutter-lg z-[60] w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-5px_rgba(37,211,102,0.6)] flex items-center justify-center hover:scale-105 transition-transform duration-state-change focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
      >
        {open ? (
          <X className="w-6 h-6" aria-hidden="true" />
        ) : (
          <>
            <WhatsAppGlyph className="w-7 h-7" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-luxury-gold border-2 border-surface animate-pulse" />
          </>
        )}
      </button>

      {!open && (
        <div className="hidden md:block fixed bottom-[30px] right-[92px] z-[60] pointer-events-none rounded-full bg-surface-container-high border border-outline px-gutter-md py-gutter-xs font-body text-label-sm text-on-surface shadow-lg">
          Need help? Book a free call 💬
        </div>
      )}

      {/* Chat window */}
      {open && (
        <section
          id="chat-assistant"
          role="dialog"
          aria-label="Visual Hubz WhatsApp assistant"
          className="fixed z-[60] bottom-[92px] right-gutter-md sm:right-gutter-lg w-[calc(100vw-32px)] sm:w-[380px] h-[min(620px,calc(100vh-120px))] flex flex-col rounded-2xl overflow-hidden border border-outline shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] bg-[#0B141A]"
        >
          {/* Header */}
          <header className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm bg-[#1F2C34] border-b border-black/30">
            <img
              src="/images/visualhubz_logo_mark.jpeg"
              alt=""
              className="w-10 h-10 rounded-full object-cover bg-black"
            />
            <div className="flex-1 min-w-0">
              <p className="font-body text-title-md text-white leading-tight">Visual Hubz Assistant</p>
              <p className="font-body text-label-sm text-[#25D366]">
                {typing ? 'typing…' : 'online · replies instantly'}
              </p>
            </div>
            <button
              type="button"
              onClick={start}
              aria-label="Start over"
              title="Start over"
              className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </header>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="relative flex-1 overflow-y-auto px-gutter-md py-gutter-md flex flex-col gap-gutter-sm bg-[radial-gradient(rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:16px_16px]"
            aria-live="polite"
          >
            <p className="self-center rounded-md bg-[#182229] px-gutter-sm py-1 font-body text-[11px] text-[#8696A0]">
              🔒 Your details are only used to schedule your meeting
            </p>

            {messages.map((m) => (
              <div
                key={m.id}
                className={`max-w-[85%] rounded-lg px-gutter-sm pt-1.5 pb-1 shadow-sm ${
                  m.from === 'user'
                    ? 'self-end bg-[#005C4B] rounded-tr-none'
                    : 'self-start bg-[#202C33] rounded-tl-none'
                }`}
              >
                <p className="font-body text-[14px] leading-snug text-[#E9EDEF] whitespace-pre-line">
                  {m.text}
                </p>
                <p className="mt-0.5 flex items-center justify-end gap-1 font-body text-[10px] text-[#8696A0]">
                  {m.time}
                  {m.from === 'user' && <CheckCheck className="w-3.5 h-3.5 text-[#53BDEB]" aria-hidden="true" />}
                </p>
              </div>
            ))}

            {typing && (
              <div className="self-start bg-[#202C33] rounded-lg rounded-tl-none px-gutter-md py-gutter-sm flex gap-1" aria-label="Assistant is typing">
                {[0, 150, 300].map((delay) => (
                  <span
                    key={delay}
                    className="w-2 h-2 rounded-full bg-[#8696A0] animate-bounce"
                    style={{ animationDelay: `${delay}ms` }}
                  />
                ))}
              </div>
            )}

            {chips && (
              <div ref={chipsRef} className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                {chips.map((chip, i) => (
                  <Fragment key={chip.label}>
                  {'group' in chip && chip.group !== (chips[i - 1] as { group?: string } | undefined)?.group && (
                    <p className="basis-full pt-gutter-xs font-label text-label-sm tracking-widest text-[#8696A0] uppercase">
                      {chip.group}
                    </p>
                  )}
                  <button
                    type="button"
                    disabled={'disabled' in chip && chip.disabled}
                    onClick={chip.onClick}
                    className="rounded-full border border-[#25D366]/50 bg-[#202C33] px-gutter-md py-1.5 font-body text-label-sm text-[#25D366] hover:bg-[#25D366] hover:text-[#0B141A] transition-colors disabled:opacity-35 disabled:pointer-events-none"
                  >
                    {chip.label}
                  </button>
                  </Fragment>
                ))}
              </div>
            )}

            {step === 'done' && (
              <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-[#25D366] px-gutter-md py-gutter-sm font-body text-label-lg text-[#0B141A] hover:opacity-90"
                >
                  <WhatsAppGlyph className="w-4 h-4" />
                  Continue on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={start}
                  className="font-body text-label-sm text-[#8696A0] hover:text-white"
                >
                  Book another meeting
                </button>
              </div>
            )}
          </div>

          {/* Composer */}
          <form onSubmit={submit} className="bg-[#1F2C34] px-gutter-sm py-gutter-sm">
            {error && (
              <p role="alert" className="px-gutter-sm pb-gutter-xs font-body text-label-sm text-[#F15C6D]">
                {error}
              </p>
            )}
            <div className="flex items-center gap-gutter-sm">
              <div className="flex-1 flex items-center gap-gutter-sm rounded-full bg-[#2A3942] px-gutter-md">
                {step === 'phone' && (
                  <span className="font-body text-body-md text-[#8696A0] tabular-nums">+91</span>
                )}
                {step === 'date' && <CalendarDays className="w-4 h-4 text-[#8696A0] shrink-0" aria-hidden="true" />}
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => onInputChange(e.target.value)}
                  disabled={!typedStep || typing}
                  type={step === 'date' ? 'date' : step === 'phone' ? 'tel' : 'text'}
                  inputMode={step === 'phone' ? 'numeric' : undefined}
                  autoComplete={step === 'name' ? 'name' : step === 'phone' ? 'tel-national' : 'off'}
                  maxLength={step === 'phone' ? 10 : 50}
                  min={step === 'date' ? min : undefined}
                  max={step === 'date' ? max : undefined}
                  aria-label={
                    step === 'name'
                      ? 'Your name'
                      : step === 'phone'
                        ? 'WhatsApp number, 10 digits'
                        : step === 'date'
                          ? 'Meeting date'
                          : 'Message'
                  }
                  aria-invalid={!!error}
                  placeholder={
                    step === 'name'
                      ? 'Type your name (letters only)'
                      : step === 'phone'
                        ? '10-digit WhatsApp number'
                        : typedStep
                          ? ''
                          : step === 'done'
                            ? 'Booking confirmed'
                            : 'Choose an option above'
                  }
                  className="flex-1 min-w-0 bg-transparent py-2.5 font-body text-body-md text-[#E9EDEF] placeholder:text-[#8696A0] outline-none disabled:cursor-not-allowed [color-scheme:dark] tabular-nums"
                />
                {step === 'phone' && (
                  <span className="font-body text-[11px] text-[#8696A0] tabular-nums">{input.length}/10</span>
                )}
              </div>
              <button
                type="submit"
                disabled={!typedStep || typing || !input}
                aria-label="Send"
                className="w-11 h-11 shrink-0 rounded-full bg-[#00A884] text-white flex items-center justify-center disabled:opacity-40 hover:bg-[#06CF9C] transition-colors"
              >
                {step === 'saving' ? (
                  <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                ) : step === 'done' ? (
                  <Check className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Send className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </form>
        </section>
      )}
    </>
  );
}

/** Simple WhatsApp-style chat glyph. */
function WhatsAppGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2.1 7L3.2 29l6.4-1.8c2 1.1 4.2 1.6 6.4 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2 0-4-.6-5.7-1.6l-.4-.2-3.8 1 1-3.7-.3-.4c-1.2-1.8-1.8-3.8-1.8-5.9C5 10 9.9 5.2 16 5.2S27 10 27 15.8 22.1 26.4 16 26.4zm6-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z" />
    </svg>
  );
}

