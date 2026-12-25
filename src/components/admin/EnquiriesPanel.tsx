import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CalendarClock,
  ChevronDown,
  Download,
  Inbox,
  Loader2,
  Mail,
  MessageSquareText,
  Phone,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { SERVICE_GROUPS } from '../../data/agencyData';
import {
  ENQUIRY_STATUSES,
  deleteEnquiry,
  describeError,
  subscribeEnquiries,
  updateEnquiryStatus,
  type Enquiry,
  type EnquiryStatus,
} from '../../lib/admin';

const STATUS_STYLE: Record<EnquiryStatus, string> = {
  new: 'bg-electric-blue/15 text-electric-blue border-electric-blue/40',
  contacted: 'bg-neon-cyan/15 text-neon-cyan border-neon-cyan/40',
  confirmed: 'bg-luxury-gold/15 text-luxury-gold border-luxury-gold/40',
  completed: 'bg-success/15 text-success border-success/40',
  cancelled: 'bg-on-surface-variant/10 text-on-surface-variant border-on-surface-variant/30',
};

const label = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const fmtDateTime = (d: Date | null) =>
  d
    ? d.toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' })
    : '—';
const fmtMeeting = (e: Enquiry) =>
  e.meetingDate
    ? `${new Date(`${e.meetingDate}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short' })} · ${e.meetingTime}`
    : '';

const digits = (phone: string) => phone.replace(/\D/g, '');
const waNumber = (phone: string) => {
  const d = digits(phone);
  return d.length === 10 ? `91${d}` : d;
};

interface Filters {
  q: string;
  category: string;
  service: string;
  source: string;
  status: string;
  from: string;
  to: string;
}
const EMPTY: Filters = { q: '', category: '', service: '', source: '', status: '', from: '', to: '' };

function toCsv(rows: Enquiry[]) {
  const head = ['Received', 'Source', 'Status', 'Name', 'Phone', 'Email', 'Company', 'Category', 'Service', 'Meeting date', 'Meeting time', 'Budget', 'Message'];
  const cell = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const lines = rows.map((r) =>
    [fmtDateTime(r.createdAt), r.source, r.status, r.name, r.phone, r.email, r.company, r.category, r.service, r.meetingDate, r.meetingTime, r.budget, r.message]
      .map(cell)
      .join(','),
  );
  return [head.map(cell).join(','), ...lines].join('\n');
}

export function EnquiriesPanel({ onCount }: { onCount: (n: number) => void }) {
  const [items, setItems] = useState<Enquiry[] | null>(null);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState<Filters>(EMPTY);
  const [open, setOpen] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [actionError, setActionError] = useState('');

  useEffect(
    () =>
      subscribeEnquiries(
        (list) => {
          setItems(list);
          setError('');
        },
        (err) => setError(describeError(err)),
      ),
    [],
  );

  useEffect(() => {
    if (items) onCount(items.length);
  }, [items, onCount]);

  const services = useMemo(
    () => [...new Set((items ?? []).map((i) => i.service).filter(Boolean))].sort(),
    [items],
  );

  const filtered = useMemo(() => {
    if (!items) return [];
    const q = filters.q.trim().toLowerCase();
    const from = filters.from ? new Date(`${filters.from}T00:00:00`) : null;
    const to = filters.to ? new Date(`${filters.to}T23:59:59`) : null;
    return items.filter((e) => {
      if (q && ![e.name, e.phone, e.email, e.service, e.company, e.message].some((v) => v.toLowerCase().includes(q))) return false;
      if (filters.category && e.category !== filters.category) return false;
      if (filters.service && e.service !== filters.service) return false;
      if (filters.source && e.source !== filters.source) return false;
      if (filters.status && e.status !== filters.status) return false;
      if (from && (!e.createdAt || e.createdAt < from)) return false;
      if (to && (!e.createdAt || e.createdAt > to)) return false;
      return true;
    });
  }, [items, filters]);

  const stats = useMemo(() => {
    const list = items ?? [];
    const weekAgo = Date.now() - 7 * 24 * 3600 * 1000;
    const today = new Date().toISOString().slice(0, 10);
    return [
      { label: 'Total enquiries', value: list.length, Icon: Inbox, tone: 'text-on-surface' },
      { label: 'New', value: list.filter((e) => e.status === 'new').length, Icon: Sparkles, tone: 'text-electric-blue' },
      { label: 'Last 7 days', value: list.filter((e) => (e.createdAt?.getTime() ?? 0) >= weekAgo).length, Icon: CalendarClock, tone: 'text-neon-cyan' },
      {
        label: 'Upcoming meetings',
        value: list.filter((e) => e.meetingDate >= today && e.status !== 'cancelled').length,
        Icon: CalendarClock,
        tone: 'text-luxury-gold',
      },
    ];
  }, [items]);

  const set = (key: keyof Filters) => (value: string) => setFilters((f) => ({ ...f, [key]: value }));
  const active = Object.values(filters).some(Boolean);

  const changeStatus = async (e: Enquiry, status: EnquiryStatus) => {
    setActionError('');
    try {
      await updateEnquiryStatus(e, status);
    } catch (err) {
      setActionError(describeError(err));
    }
  };

  const remove = async (e: Enquiry) => {
    setActionError('');
    try {
      await deleteEnquiry(e);
      setConfirmDelete(null);
    } catch (err) {
      setActionError(describeError(err));
    }
  };

  const exportCsv = () => {
    const blob = new Blob([`\uFEFF${toCsv(filtered)}`], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `visualhubz-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const field =
    'rounded-xl bg-surface-container border border-outline px-3 py-2.5 font-body text-body-md text-on-surface focus:outline-none focus:border-luxury-gold [color-scheme:dark]';

  return (
    <section className="flex flex-col gap-gutter-lg" aria-label="Enquiries">
      <div className="flex flex-wrap items-end justify-between gap-gutter-md">
        <div>
          <h2 className="font-headline text-headline-md text-on-surface">Enquiries</h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Chat-assistant bookings and contact-form messages, updated live.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          disabled={!filtered.length}
          className="inline-flex items-center gap-2 rounded-full border border-outline-gold px-4 py-2 font-body text-label-lg text-luxury-gold hover:bg-luxury-gold hover:text-on-accent disabled:opacity-40 transition-colors"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          Export CSV
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        {stats.map(({ label: l, value, Icon, tone }) => (
          <div key={l} className="rounded-2xl border border-outline bg-surface-container p-gutter-md flex items-center gap-gutter-md">
            <span className="w-10 h-10 shrink-0 grid place-items-center rounded-xl bg-surface-container-high">
              <Icon className={`w-5 h-5 ${tone}`} aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className={`font-display text-title-lg tabular-nums ${tone}`}>{items ? value : '–'}</span>
              <span className="font-body text-label-sm text-on-surface-variant">{l}</span>
            </span>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-outline bg-surface-container/60 p-gutter-md grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-3">
        <label className="relative sm:col-span-2 xl:col-span-2">
          <span className="sr-only">Search</span>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" aria-hidden="true" />
          <input
            value={filters.q}
            onChange={(e) => set('q')(e.target.value)}
            placeholder="Search name, phone, email…"
            className={`${field} w-full pl-9`}
          />
        </label>
        <select value={filters.category} onChange={(e) => set('category')(e.target.value)} className={field} aria-label="Category">
          <option value="">All categories</option>
          {SERVICE_GROUPS.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        <select value={filters.service} onChange={(e) => set('service')(e.target.value)} className={field} aria-label="Service">
          <option value="">All services</option>
          {services.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select value={filters.source} onChange={(e) => set('source')(e.target.value)} className={field} aria-label="Source">
          <option value="">All sources</option>
          <option value="Chat assistant">Chat assistant</option>
          <option value="Contact form">Contact form</option>
        </select>
        <select value={filters.status} onChange={(e) => set('status')(e.target.value)} className={field} aria-label="Status">
          <option value="">All statuses</option>
          {ENQUIRY_STATUSES.map((s) => (
            <option key={s} value={s}>{label(s)}</option>
          ))}
        </select>
        <label className="flex flex-col">
          <span className="sr-only">Received from</span>
          <input type="date" value={filters.from} onChange={(e) => set('from')(e.target.value)} className={field} title="Received from" />
        </label>
        <label className="flex flex-col">
          <span className="sr-only">Received to</span>
          <input type="date" value={filters.to} onChange={(e) => set('to')(e.target.value)} className={field} title="Received to" />
        </label>
        <div className="sm:col-span-2 lg:col-span-4 xl:col-span-8 flex items-center justify-between gap-3">
          <span className="font-body text-label-sm text-on-surface-variant">
            Showing <strong className="text-on-surface">{filtered.length}</strong> of {items?.length ?? 0}
          </span>
          {active && (
            <button type="button" onClick={() => setFilters(EMPTY)} className="inline-flex items-center gap-1.5 font-body text-label-sm text-neon-cyan hover:text-luxury-gold">
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {(error || actionError) && (
        <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 font-body text-body-md text-red-200">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
          {error || actionError}
        </p>
      )}

      {/* List */}
      {!items && !error ? (
        <div className="py-section grid place-items-center">
          <Loader2 className="w-7 h-7 animate-spin text-luxury-gold" aria-label="Loading enquiries" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-outline py-section text-center font-body text-body-md text-on-surface-variant">
          {items?.length ? 'No enquiries match these filters.' : 'No enquiries yet. They will appear here the moment one arrives.'}
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {filtered.map((e) => {
            const key = `${e.collection}/${e.id}`;
            const isOpen = open === key;
            const meeting = fmtMeeting(e);
            return (
              <li key={key} className="rounded-2xl border border-outline bg-surface-container hover:border-outline-blue transition-colors">
                <div className="p-gutter-md grid grid-cols-1 md:grid-cols-[1.3fr_1.4fr_1fr_auto] gap-3 md:gap-gutter-md md:items-center">
                  {/* Who */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-headline text-title-md text-on-surface truncate">{e.name || 'Unnamed'}</span>
                      {e.status === 'new' && <span className="w-2 h-2 rounded-full bg-electric-blue shrink-0" aria-label="New" />}
                    </div>
                    <div className="font-body text-label-sm text-on-surface-variant truncate tabular-nums">
                      {e.phone}
                      {e.email ? ` · ${e.email}` : ''}
                    </div>
                  </div>
                  {/* What */}
                  <div className="min-w-0 flex flex-col gap-1">
                    <span className="font-body text-body-md text-on-surface truncate">{e.service || '—'}</span>
                    <span className="flex flex-wrap gap-1.5">
                      {e.category && (
                        <span className={`rounded-full border px-2 py-0.5 font-label text-[11px] ${e.category === 'Our Services' ? 'border-outline-gold text-luxury-gold' : 'border-outline-blue text-neon-cyan'}`}>
                          {e.category}
                        </span>
                      )}
                      <span className="rounded-full border border-outline px-2 py-0.5 font-label text-[11px] text-on-surface-variant">
                        {e.source}
                      </span>
                    </span>
                  </div>
                  {/* When */}
                  <div className="font-body text-label-sm text-on-surface-variant">
                    {meeting && (
                      <div className="flex items-center gap-1.5 text-luxury-gold">
                        <CalendarClock className="w-3.5 h-3.5" aria-hidden="true" />
                        {meeting}
                      </div>
                    )}
                    <div>Received {fmtDateTime(e.createdAt)}</div>
                  </div>
                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-2 md:justify-end">
                    <select
                      value={e.status}
                      onChange={(ev) => changeStatus(e, ev.target.value as EnquiryStatus)}
                      aria-label={`Status for ${e.name}`}
                      className={`rounded-full border px-3 py-1.5 font-label text-label-sm focus:outline-none [color-scheme:dark] ${STATUS_STYLE[e.status]}`}
                    >
                      {ENQUIRY_STATUSES.map((s) => (
                        <option key={s} value={s} className="bg-surface text-on-surface">
                          {label(s)}
                        </option>
                      ))}
                    </select>
                    {e.phone && (
                      <a
                        href={`https://wa.me/${waNumber(e.phone)}`}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`WhatsApp ${e.name}`}
                        className="w-9 h-9 grid place-items-center rounded-full bg-[#25D366]/15 text-[#25D366] hover:bg-[#25D366] hover:text-[#0B141A] transition-colors"
                      >
                        <MessageSquareText className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                    {e.phone && (
                      <a href={`tel:+${waNumber(e.phone)}`} aria-label={`Call ${e.name}`} className="w-9 h-9 grid place-items-center rounded-full bg-surface-container-high text-on-surface hover:text-luxury-gold transition-colors">
                        <Phone className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                    {e.email && (
                      <a href={`mailto:${e.email}`} aria-label={`Email ${e.name}`} className="w-9 h-9 grid place-items-center rounded-full bg-surface-container-high text-on-surface hover:text-neon-cyan transition-colors">
                        <Mail className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : key)}
                      aria-expanded={isOpen}
                      aria-label="Show details"
                      className="w-9 h-9 grid place-items-center rounded-full bg-surface-container-high text-on-surface hover:text-luxury-gold transition-colors"
                    >
                      <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="border-t border-outline px-gutter-md py-gutter-md grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md font-body text-body-md">
                    {[
                      ['Name', e.name],
                      ['Phone / WhatsApp', e.phone],
                      ['Email', e.email],
                      ['Company', e.company],
                      ['Category', e.category],
                      ['Service', e.service],
                      ['Meeting', meeting],
                      ['Budget', e.budget ? `₹${Number(e.budget).toLocaleString('en-IN')}+` : ''],
                    ]
                      .filter(([, v]) => v)
                      .map(([k, v]) => (
                        <div key={k}>
                          <div className="font-label text-label-sm text-on-surface-variant">{k}</div>
                          <div className="text-on-surface break-words">{v}</div>
                        </div>
                      ))}
                    {e.message && (
                      <div className="sm:col-span-2 lg:col-span-4">
                        <div className="font-label text-label-sm text-on-surface-variant">Message</div>
                        <p className="text-on-surface whitespace-pre-wrap">{e.message}</p>
                      </div>
                    )}
                    <div className="sm:col-span-2 lg:col-span-4 flex justify-end">
                      {confirmDelete === key ? (
                        <span className="flex items-center gap-2">
                          <span className="font-body text-label-sm text-on-surface-variant">Delete permanently?</span>
                          <button type="button" onClick={() => remove(e)} className="rounded-full bg-red-500 px-3 py-1.5 font-body text-label-sm text-white">
                            Delete
                          </button>
                          <button type="button" onClick={() => setConfirmDelete(null)} className="rounded-full border border-outline px-3 py-1.5 font-body text-label-sm text-on-surface">
                            Cancel
                          </button>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(key)}
                          className="inline-flex items-center gap-1.5 font-body text-label-sm text-on-surface-variant hover:text-red-300"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                          Delete enquiry
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
