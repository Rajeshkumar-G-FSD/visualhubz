import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { watchAuth, type User } from '../../lib/admin';
import { AdminLogin } from './AdminLogin';
import { AdminDashboard } from './AdminDashboard';

/**
 * Full-screen admin area: login card, then the dashboard once signed in.
 * Loaded lazily from the footer's admin icon.
 */
export default function AdminPortal({ onClose }: { onClose: () => void }) {
  const [user, setUser] = useState<User | null | undefined>(undefined);

  useEffect(() => watchAuth(setUser), []);

  // Lock the page behind the overlay.
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[200] overflow-y-auto overscroll-contain bg-surface text-on-surface"
      role="dialog"
      aria-modal="true"
      aria-label="Visual Hubz admin"
    >
      {user === undefined ? (
        <div className="min-h-full grid place-items-center">
          <Loader2 className="w-8 h-8 animate-spin text-luxury-gold" aria-label="Loading" />
        </div>
      ) : user ? (
        <AdminDashboard user={user} onClose={onClose} />
      ) : (
        <AdminLogin onClose={onClose} />
      )}
    </div>
  );
}
