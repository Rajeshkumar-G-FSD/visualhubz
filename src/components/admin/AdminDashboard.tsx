import { useCallback, useState } from 'react';
import { ExternalLink, Images, Inbox, LogOut } from 'lucide-react';
import { BRAND_IMAGES } from '../../data/agencyData';
import { adminSignOut, type User } from '../../lib/admin';
import { EnquiriesPanel } from './EnquiriesPanel';
import { GalleryPanel } from './GalleryPanel';

type Tab = 'enquiries' | 'gallery';

export function AdminDashboard({ user, onClose }: { user: User; onClose: () => void }) {
  const [tab, setTab] = useState<Tab>('enquiries');
  const [counts, setCounts] = useState<{ enquiries?: number; gallery?: number }>({});
  // Stable callbacks so the panels' effects don't re-run on every render.
  const setEnquiryCount = useCallback((n: number) => setCounts((c) => ({ ...c, enquiries: n })), []);
  const setGalleryCount = useCallback((n: number) => setCounts((c) => ({ ...c, gallery: n })), []);

  const tabs: { id: Tab; label: string; Icon: typeof Inbox; count?: number }[] = [
    { id: 'enquiries', label: 'Enquiries', Icon: Inbox, count: counts.enquiries },
    { id: 'gallery', label: 'Gallery', Icon: Images, count: counts.gallery },
  ];

  return (
    <div className="min-h-full flex flex-col">
      <header className="sticky top-0 z-20 border-b border-outline bg-surface/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg h-16 flex items-center gap-gutter-md">
          <img src={BRAND_IMAGES.logo} alt="" className="w-9 h-9 rounded-lg object-cover border border-outline-gold" />
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="font-headline text-label-lg text-on-surface">Visual Hubz</span>
            <span className="font-label text-label-sm text-luxury-gold tracking-widest">ADMIN</span>
          </div>

          <nav className="ml-2 sm:ml-6 flex items-center gap-1 rounded-full border border-outline bg-surface-container p-1" aria-label="Admin sections">
            {tabs.map(({ id, label, Icon, count }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                aria-current={tab === id ? 'page' : undefined}
                aria-label={count === undefined ? label : `${label} (${count})`}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 sm:px-4 py-1.5 font-body text-label-lg transition-colors ${
                  tab === id ? 'bg-luxury-gold text-on-accent' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">{label}</span>
                {count !== undefined && (
                  <span
                    className={`min-w-6 rounded-full px-1.5 text-center font-label text-label-sm ${
                      tab === id ? 'bg-on-accent/15' : 'bg-surface-container-high'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <span className="hidden lg:inline font-body text-label-sm text-on-surface-variant truncate max-w-[220px]">
              {user.email}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-full border border-outline px-3 py-2 font-body text-label-sm text-on-surface hover:border-neon-cyan transition-colors"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">View site</span>
            </button>
            <button
              type="button"
              onClick={() => adminSignOut()}
              className="inline-flex items-center gap-1.5 rounded-full border border-outline px-3 py-2 font-body text-label-sm text-on-surface hover:border-red-400 hover:text-red-300 transition-colors"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-lg py-gutter-xl">
        {/* Both panels stay mounted so their live data and counts persist. */}
        <div hidden={tab !== 'enquiries'}>
          <EnquiriesPanel onCount={setEnquiryCount} />
        </div>
        <div hidden={tab !== 'gallery'}>
          <GalleryPanel onCount={setGalleryCount} />
        </div>
      </main>
    </div>
  );
}
