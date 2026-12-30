import React from 'react';
import { humanizeStatus } from '../../lib/utils';

export const inputCls =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#92140C] disabled:opacity-60';
export const labelCls = 'block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-1.5';
export const primaryBtn =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-[#92140C] px-5 py-2.5 text-sm font-extrabold text-white shadow-md transition hover:bg-[#7a100a] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] focus-visible:ring-offset-2';
export const secondaryBtn =
  'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-red-200 hover:text-[#92140C] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] focus-visible:ring-offset-2';
export const dangerBtn =
  'inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-bold text-[#92140C] transition hover:bg-red-100 active:scale-95 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] focus-visible:ring-offset-2';

export function AdminPageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 font-outfit">{title}</h1>
        {description && <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-500">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatusBadge({ status }: { status?: string | null }) {
  const normalized = (status || '').toUpperCase();
  const styles: Record<string, string> = {
    PUBLISHED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    CONFIRMED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    COMPLETED: 'bg-sky-50 text-sky-700 border-sky-200',
    DRAFT: 'bg-amber-50 text-amber-700 border-amber-200',
    NEW: 'bg-amber-50 text-amber-700 border-amber-200',
    CANCELLED: 'bg-red-50 text-red-700 border-red-200',
    CANCELED: 'bg-red-50 text-red-700 border-red-200',
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider ${
        styles[normalized] || 'bg-slate-100 text-slate-600 border-slate-200'
      }`}
    >
      {humanizeStatus(status) || 'Unknown'}
    </span>
  );
}

export function AdminAlert({ kind, children }: { kind: 'success' | 'error' | 'info'; children: React.ReactNode }) {
  const styles = {
    success: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    error: 'border-red-200 bg-red-50 text-red-900',
    info: 'border-sky-200 bg-sky-50 text-sky-900',
  } as const;
  return (
    <div role={kind === 'error' ? 'alert' : 'status'} className={`mb-5 rounded-2xl border px-4 py-3 text-sm font-semibold ${styles[kind]}`}>
      {children}
    </div>
  );
}

export const isPublished = (status?: string | null) => (status || '').toUpperCase() === 'PUBLISHED';
