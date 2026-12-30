import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Loader2, Lock, Mail } from 'lucide-react';
import { FaiziLogo } from '../../components/FaiziLogo';
import { ApiError, getMe, login } from '../../lib/api';
import { usePageMeta } from '../../lib/seo';
import { AdminAlert, inputCls, labelCls, primaryBtn } from './adminShared';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from || '/admin';

  usePageMeta({ title: 'Admin Login | Faizi Pets Health Clinic' });

  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  // Already signed in? Go straight to the dashboard.
  useEffect(() => {
    getMe()
      .then(() => navigate(from, { replace: true }))
      .catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError('');
    try {
      await login(email.trim(), password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.status === 401
            ? 'Incorrect email or password. Please try again.'
            : err.message
          : 'Login failed. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#0F2C59] via-[#123a73] to-[#F8FAFC] px-4 py-16 sm:py-20">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-md">
        <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-2xl sm:p-9">
          <div className="flex justify-center">
            <FaiziLogo variant="horizontal" />
          </div>
          <h1 className="mt-6 text-center text-2xl font-black text-slate-900 font-outfit">Admin Login</h1>
          <p className="mt-1.5 text-center text-sm text-slate-500">
            Sign in to manage blog posts and appointments.
          </p>

          {error && (
            <div className="mt-5">
              <AdminAlert kind="error">{error}</AdminAlert>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate={false}>
            <div>
              <label htmlFor="admin-email" className={labelCls}>
                Email address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`${inputCls} pl-10`}
                />
              </div>
            </div>
            <div>
              <label htmlFor="admin-password" className={labelCls}>
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Your password"
                  className={`${inputCls} pl-10 pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 hover:text-[#92140C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={submitting} aria-busy={submitting} className={`${primaryBtn} w-full py-3.5`}>
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Signing in…
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
        </div>
        <p className="mt-5 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-white/90 hover:text-white rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to website
          </Link>
        </p>
      </div>
    </div>
  );
}
