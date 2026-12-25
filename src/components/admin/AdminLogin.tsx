import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  X,
} from 'lucide-react';
import { BRAND_IMAGES } from '../../data/agencyData';
import { adminResetPassword, adminSignIn, describeError } from '../../lib/admin';

export function AdminLogin({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const emailRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    emailRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setNotice('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }
    setBusy(true);
    try {
      await adminSignIn(email, password);
      // AdminPortal switches to the dashboard via the auth listener.
    } catch (err) {
      setError(describeError(err));
      setBusy(false);
    }
  };

  const forgot = async () => {
    setError('');
    setNotice('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter your admin email above, then tap "Forgot password?".');
      emailRef.current?.focus();
      return;
    }
    try {
      await adminResetPassword(email);
      setNotice(`If ${email.trim()} is an admin account, a reset link is on its way.`);
    } catch (err) {
      setError(describeError(err));
    }
  };

  const inputClass =
    'w-full rounded-xl bg-surface/70 border border-outline pl-11 pr-4 py-3.5 font-body text-body-md text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-luxury-gold focus:ring-2 focus:ring-luxury-gold/30 transition';

  return (
    <div className="relative min-h-full flex items-center justify-center px-gutter-lg py-section overflow-hidden">
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-electric-blue/20 blur-[140px]" />
        <div className="absolute -bottom-40 -right-40 w-[520px] h-[520px] rounded-full bg-luxury-gold/15 blur-[140px]" />
        <div className="absolute inset-0 bg-hatch opacity-20" />
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close admin login"
        className="absolute top-5 right-5 z-10 w-11 h-11 grid place-items-center rounded-full border border-outline bg-surface-container/80 text-on-surface hover:border-luxury-gold hover:text-luxury-gold transition-colors"
      >
        <X className="w-5 h-5" aria-hidden="true" />
      </button>

      <div className="relative w-full max-w-md">
        <div className="rounded-[2rem] border border-on-surface/10 bg-surface-container/70 backdrop-blur-2xl shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] p-8 sm:p-10">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl bg-luxury-gold/30 blur-xl" aria-hidden="true" />
              <img
                src={BRAND_IMAGES.logo}
                alt="Visual Hubz"
                className="relative w-24 h-24 rounded-2xl object-cover border border-outline-gold"
              />
            </div>
            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-headline-md text-on-surface">Admin Portal</h1>
              <p className="font-body text-body-md text-on-surface-variant">
                Sign in to manage enquiries and your gallery.
              </p>
            </div>
          </div>

          <form onSubmit={submit} className="mt-8 flex flex-col gap-4" noValidate>
            <label className="flex flex-col gap-1.5">
              <span className="font-body text-label-lg text-on-surface">Email</span>
              <span className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" aria-hidden="true" />
                <input
                  ref={emailRef}
                  type="email"
                  autoComplete="username"
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@email.com"
                  className={inputClass}
                />
              </span>
            </label>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="admin-password" className="font-body text-label-lg text-on-surface">
                  Password
                </label>
                <button
                  type="button"
                  onClick={forgot}
                  className="font-body text-label-sm text-neon-cyan hover:text-luxury-gold transition-colors"
                >
                  Forgot password?
                </button>
              </div>
              <span className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" aria-hidden="true" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`${inputClass} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 grid place-items-center rounded-lg text-on-surface-variant hover:text-on-surface"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </span>
            </div>

            {error && (
              <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 font-body text-body-md text-red-200">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                {error}
              </p>
            )}
            {notice && (
              <p role="status" className="flex items-start gap-2 rounded-xl border border-success/40 bg-success/10 px-4 py-3 font-body text-body-md text-on-surface">
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-success" aria-hidden="true" />
                {notice}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-luxury-gold px-6 py-3.5 font-body text-label-lg text-on-accent shadow-[0_15px_40px_-12px_rgba(255,201,40,0.6)] hover:brightness-105 disabled:opacity-70 disabled:cursor-wait transition"
            >
              {busy ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> : null}
              {busy ? 'Signing in…' : 'Sign in'}
              {!busy && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
            </button>
          </form>
        </div>

        <p className="mt-6 flex items-center justify-center gap-2 font-label text-label-sm text-on-surface-variant">
          <ShieldCheck className="w-4 h-4 text-success" aria-hidden="true" />
          Protected area · Secured by Firebase
        </p>
      </div>
    </div>
  );
}
