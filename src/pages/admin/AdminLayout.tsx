import React, { useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  CalendarCheck,
  ExternalLink,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  LayoutDashboard,
  Loader2,
  LogOut,
  PenSquare,
  Tags,
} from 'lucide-react';
import { FaiziLogo } from '../../components/FaiziLogo';
import { AdminUser, getMe, logout } from '../../lib/api';
import { usePageMeta } from '../../lib/seo';

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/posts', label: 'Posts', icon: FileText, end: false },
  { to: '/admin/posts/new', label: 'New Post', icon: PenSquare, end: false },
  { to: '/admin/categories', label: 'Categories', icon: FolderOpen, end: false },
  { to: '/admin/tags', label: 'Tags', icon: Tags, end: false },
  { to: '/admin/appointments', label: 'Appointments', icon: CalendarCheck, end: false },
  { to: '/admin/media', label: 'Media / Upload', icon: ImageIcon, end: false },
];

export interface AdminOutletContext {
  user: AdminUser;
}

export default function AdminLayout() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checking, setChecking] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  usePageMeta({ title: 'Admin | Faizi Pets Health Clinic' });

  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  useEffect(() => {
    let cancelled = false;
    getMe()
      .then((res) => {
        if (!cancelled) setUser(res.user);
      })
      .catch(() => {
        if (!cancelled) setUser(null);
      })
      .finally(() => {
        if (!cancelled) setChecking(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (checking) {
    return (
      <div role="status" className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-slate-500">
        <Loader2 className="h-9 w-9 animate-spin text-[#92140C]" aria-hidden="true" />
        <p className="text-sm font-semibold">Checking your session…</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      // Session may already be gone — still leave the admin area.
    }
    navigate('/admin/login', { replace: true });
  };

  const navLinkCls = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold whitespace-nowrap transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
      isActive ? 'bg-[#92140C] text-white shadow-md' : 'text-slate-200 hover:bg-white/10 hover:text-white'
    }`;

  return (
    <div className="bg-[#F8FAFC]">
      <div className="mx-auto flex max-w-[1400px] flex-col lg:min-h-[calc(100vh-160px)] lg:flex-row">
        {/* Sidebar / mobile top bar */}
        <aside className="bg-[#0F2C59] text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-72 lg:shrink-0 lg:flex-col">
          <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-5 lg:flex-col lg:items-stretch lg:gap-0 lg:px-5 lg:py-6">
            <div className="rounded-2xl bg-white p-2.5 lg:mb-5">
              <FaiziLogo variant="horizontal" />
            </div>
            <div className="hidden lg:block">
              <p className="text-xs font-extrabold uppercase tracking-widest text-amber-300">Clinic Admin</p>
              <p className="mt-1 truncate text-sm font-bold text-white">{user.name}</p>
              <p className="truncate text-xs text-slate-300">{user.email}</p>
            </div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-amber-300 lg:hidden">Admin</p>
          </div>

          <nav aria-label="Admin navigation" className="flex gap-1.5 overflow-x-auto px-4 pb-4 lg:flex-1 lg:flex-col lg:overflow-visible lg:px-4">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={navLinkCls}>
                <item.icon className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden space-y-1.5 border-t border-white/10 p-4 lg:block">
            <Link
              to="/"
              className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-200 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <ExternalLink className="h-4.5 w-4.5" aria-hidden="true" /> View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-bold text-slate-200 transition hover:bg-[#92140C] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
            >
              <LogOut className="h-4.5 w-4.5" aria-hidden="true" /> Logout
            </button>
          </div>
        </aside>

        {/* Mobile utility row */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2.5 lg:hidden">
          <span className="truncate text-xs font-bold text-slate-600">
            {user.name} · {user.email}
          </span>
          <span className="flex shrink-0 gap-2">
            <Link to="/" className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700">
              View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg bg-[#92140C] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
            >
              Logout
            </button>
          </span>
        </div>

        <main className="min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
          <Outlet context={{ user } satisfies AdminOutletContext} />
        </main>
      </div>
    </div>
  );
}
