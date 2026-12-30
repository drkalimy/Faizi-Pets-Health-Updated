import React, { useCallback, useEffect, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  CalendarCheck,
  FileText,
  FolderOpen,
  PenSquare,
  Tags,
  Globe,
  FileEdit,
  Clock3,
} from 'lucide-react';
import {
  Appointment,
  BlogPost,
  getAdminAppointments,
  getAdminCategories,
  getAdminPosts,
  getAdminStats,
  getAdminTags,
} from '../../lib/api';
import { formatDate, formatDateTime, humanizeStatus } from '../../lib/utils';
import { ErrorState, LoadingState } from '../shared';
import { AdminPageHeader, StatusBadge, isPublished, primaryBtn, secondaryBtn } from './adminShared';
import type { AdminOutletContext } from './AdminLayout';

interface StatCard {
  label: string;
  value: string;
  icon: React.ReactNode;
  to?: string;
}

const humanizeKey = (key: string) =>
  key
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

export default function DashboardPage() {
  const { user } = useOutletContext<AdminOutletContext>();
  const [cards, setCards] = useState<StatCard[]>([]);
  const [recentPosts, setRecentPosts] = useState<BlogPost[]>([]);
  const [recentAppointments, setRecentAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [statsRes, postsRes, apptsRes, catsRes, tagsRes] = await Promise.all([
        getAdminStats().catch(() => null),
        getAdminPosts().catch(() => ({ posts: [] as BlogPost[] })),
        getAdminAppointments().catch(() => ({ appointments: [] as Appointment[] })),
        getAdminCategories().catch(() => ({ categories: [] })),
        getAdminTags().catch(() => ({ tags: [] })),
      ]);

      const posts = postsRes.posts || [];
      const appointments = apptsRes.appointments || [];
      setRecentPosts(posts.slice(0, 5));
      setRecentAppointments(appointments.slice(0, 5));

      const stats = (statsRes?.stats || statsRes || {}) as Record<string, unknown>;
      const num = (...keys: string[]) => {
        for (const k of keys) {
          if (typeof stats[k] === 'number') return stats[k] as number;
        }
        return undefined;
      };

      const published = num('publishedPosts', 'published', 'postsPublished') ??
        posts.filter((p) => isPublished(p.status)).length;
      const drafts = num('draftPosts', 'drafts', 'postsDraft') ??
        posts.filter((p) => !isPublished(p.status)).length;
      const totalPosts = num('totalPosts', 'posts', 'postCount') ?? posts.length;
      const totalAppointments =
        num('totalAppointments', 'appointments', 'appointmentCount') ?? appointments.length;
      const pendingAppointments =
        num('pendingAppointments', 'pending') ??
        appointments.filter((a) => (a.status || '').toUpperCase() === 'NEW').length;

      const baseCards: StatCard[] = [
        { label: 'Total Posts', value: String(totalPosts), icon: <FileText className="h-6 w-6 text-[#0F2C59]" />, to: '/admin/posts' },
        { label: 'Published', value: String(published), icon: <Globe className="h-6 w-6 text-emerald-600" />, to: '/admin/posts' },
        { label: 'Drafts', value: String(drafts), icon: <FileEdit className="h-6 w-6 text-amber-600" />, to: '/admin/posts' },
        { label: 'Appointments', value: String(totalAppointments), icon: <CalendarCheck className="h-6 w-6 text-[#92140C]" />, to: '/admin/appointments' },
        { label: 'Pending Appointments', value: String(pendingAppointments), icon: <Clock3 className="h-6 w-6 text-amber-600" />, to: '/admin/appointments' },
        { label: 'Categories', value: String(num('totalCategories', 'categories') ?? catsRes.categories.length), icon: <FolderOpen className="h-6 w-6 text-sky-700" />, to: '/admin/categories' },
        { label: 'Tags', value: String(num('totalTags', 'tags') ?? tagsRes.tags.length), icon: <Tags className="h-6 w-6 text-indigo-600" />, to: '/admin/tags' },
      ];

      // Surface any extra numeric stats the API returns that we don't already show.
      const known = new Set([
        'publishedPosts','published','postsPublished','draftPosts','drafts','postsDraft',
        'totalPosts','posts','postCount','totalAppointments','appointments','appointmentCount',
        'pendingAppointments','pending','totalCategories','categories','totalTags','tags','stats',
      ]);
      Object.entries(stats).forEach(([key, value]) => {
        if (!known.has(key) && (typeof value === 'number' || typeof value === 'string')) {
          baseCards.push({
            label: humanizeKey(key),
            value: String(value),
            icon: <FileText className="h-6 w-6 text-slate-500" />,
          });
        }
      });

      setCards(baseCards);
    } catch {
      setError('Could not load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) return <LoadingState label="Loading dashboard…" />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  return (
    <div>
      <AdminPageHeader
        title={`Welcome back, ${user.name.split(' ')[0]}`}
        description="Manage blog articles, categories, tags and appointment requests for Faizi Pets Health Clinic."
        action={
          <Link to="/admin/posts/new" className={primaryBtn}>
            <PenSquare className="h-4 w-4" /> New Post
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const inner = (
            <>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8F6F0]">{card.icon}</span>
              <span>
                <span className="block text-3xl font-black text-slate-900 font-outfit">{card.value}</span>
                <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-400">{card.label}</span>
              </span>
            </>
          );
          const cls =
            'flex items-center gap-4 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-lg';
          return card.to ? (
            <Link key={card.label} to={card.to} className={`${cls} focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C]`}>
              {inner}
            </Link>
          ) : (
            <div key={card.label} className={cls}>
              {inner}
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <section aria-labelledby="dash-posts" className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 id="dash-posts" className="text-lg font-black text-slate-900 font-outfit">Recent Posts</h2>
            <Link to="/admin/posts" className="text-xs font-extrabold uppercase tracking-wider text-[#0F2C59] hover:text-[#92140C]">
              View all
            </Link>
          </div>
          {recentPosts.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-sm text-slate-500">No posts yet. Write your first pet care article.</p>
              <Link to="/admin/posts/new" className={`${primaryBtn} mt-4`}>
                <PenSquare className="h-4 w-4" /> Write a Post
              </Link>
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-slate-100">
              {recentPosts.map((post) => (
                <li key={post.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <Link to={`/admin/posts/${post.id}/edit`} className="block truncate text-sm font-bold text-slate-800 hover:text-[#92140C]">
                      {post.title}
                    </Link>
                    <p className="text-xs text-slate-400">
                      {post.category?.name || 'Uncategorized'} · {formatDate(post.updatedAt || post.publishedAt || post.createdAt)}
                    </p>
                  </div>
                  <StatusBadge status={post.status} />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="dash-appts" className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 id="dash-appts" className="text-lg font-black text-slate-900 font-outfit">Recent Appointments</h2>
            <Link to="/admin/appointments" className="text-xs font-extrabold uppercase tracking-wider text-[#0F2C59] hover:text-[#92140C]">
              View all
            </Link>
          </div>
          {recentAppointments.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              No appointment requests yet. New website bookings will appear here.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-100">
              {recentAppointments.map((appt) => (
                <li key={appt.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-800">
                      {appt.ownerName}
                      {appt.petName ? ` · ${appt.petName}` : ''}
                    </p>
                    <p className="truncate text-xs text-slate-400">
                      {appt.service} · {formatDateTime(appt.createdAt)} · {humanizeStatus(appt.status)}
                    </p>
                  </div>
                  <StatusBadge status={appt.status} />
                </li>
              ))}
            </ul>
          )}
          <Link to="/admin/appointments" className={`${secondaryBtn} mt-4 w-full`}>
            <CalendarCheck className="h-4 w-4" /> Manage Appointments
          </Link>
        </section>
      </div>
    </div>
  );
}
