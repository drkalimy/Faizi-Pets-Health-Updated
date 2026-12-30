import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Loader2, Mail, MessageSquare, Phone, RefreshCw } from 'lucide-react';
import {
  ApiError,
  Appointment,
  getAdminAppointments,
  updateAppointmentStatus,
} from '../../lib/api';
import { formatDate, formatDateTime, humanizeStatus } from '../../lib/utils';
import { ErrorState, LoadingState } from '../shared';
import { AdminAlert, AdminPageHeader, StatusBadge, inputCls, secondaryBtn } from './adminShared';

const STATUSES = ['NEW', 'CONFIRMED', 'COMPLETED', 'CANCELLED'];

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [filter, setFilter] = useState('ALL');
  const [busyId, setBusyId] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getAdminAppointments();
      setAppointments(res.appointments || []);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not load appointments.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(
    () =>
      filter === 'ALL'
        ? appointments
        : appointments.filter((a) => (a.status || '').toUpperCase() === filter),
    [appointments, filter],
  );

  const changeStatus = async (appt: Appointment, status: string) => {
    const previous = appt.status;
    setBusyId(appt.id);
    setNotice('');
    setError('');
    setAppointments((prev) => prev.map((a) => (a.id === appt.id ? { ...a, status } : a)));
    try {
      await updateAppointmentStatus(appt.id, status);
      setNotice(`Appointment for ${appt.ownerName} marked as ${humanizeStatus(status)}.`);
    } catch (err) {
      setAppointments((prev) => prev.map((a) => (a.id === appt.id ? { ...a, status: previous } : a)));
      setError(err instanceof ApiError ? err.message : 'Could not update that appointment.');
    } finally {
      setBusyId('');
    }
  };

  const whatsappLink = (appt: Appointment) => {
    const digits = appt.phone.replace(/\D/g, '');
    const intl = digits.startsWith('92') ? digits : digits.startsWith('0') ? `92${digits.slice(1)}` : digits;
    const text = encodeURIComponent(
      `Hello ${appt.ownerName}, this is Faizi Pets Health Clinic regarding your appointment request for ${appt.service}.`,
    );
    return `https://wa.me/${intl}?text=${text}`;
  };

  return (
    <div>
      <AdminPageHeader
        title="Appointments"
        description="Appointment requests submitted through the website booking form. Update each status as you confirm and complete visits."
        action={
          <button type="button" onClick={load} className={secondaryBtn}>
            <RefreshCw className="h-4 w-4" /> Refresh
          </button>
        }
      />

      {notice && <AdminAlert kind="success">{notice}</AdminAlert>}
      {error && appointments.length > 0 && <AdminAlert kind="error">{error}</AdminAlert>}

      <div className="mb-5 flex flex-wrap items-center gap-3">
        <label htmlFor="appt-filter" className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
          Status
        </label>
        <select
          id="appt-filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className={`${inputCls} w-auto`}
        >
          <option value="ALL">All appointments ({appointments.length})</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {humanizeStatus(s)} ({appointments.filter((a) => (a.status || '').toUpperCase() === s).length})
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <LoadingState label="Loading appointments…" />
      ) : error && appointments.length === 0 ? (
        <ErrorState message={error} onRetry={load} />
      ) : filtered.length === 0 ? (
        <div className="rounded-3xl border border-slate-100 bg-white px-6 py-14 text-center shadow-sm">
          <h2 className="text-xl font-black text-slate-900 font-outfit">
            {appointments.length === 0 ? 'No appointment requests yet' : 'No appointments with this status'}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            {appointments.length === 0
              ? 'When pet owners book through the website, their requests will appear here.'
              : 'Try a different status filter.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((appt) => (
            <article key={appt.id} className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-lg font-black text-slate-900 font-outfit">
                    {appt.ownerName}
                    {appt.petName && <span className="text-[#92140C]"> · {appt.petName}</span>}
                    {appt.petType && <span className="text-sm font-bold text-slate-400"> ({appt.petType})</span>}
                  </h2>
                  <p className="mt-0.5 text-sm font-semibold text-[#0F2C59]">{appt.service}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Requested {formatDateTime(appt.createdAt)}
                    {appt.preferredDate && (
                      <> · Preferred {formatDate(appt.preferredDate) || appt.preferredDate}</>
                    )}
                    {appt.preferredTime && <> · {appt.preferredTime}</>}
                  </p>
                </div>
                <StatusBadge status={appt.status} />
              </div>

              {appt.notes && (
                <p className="mt-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700">
                  {appt.notes}
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
                <a
                  href={`tel:${appt.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:border-red-200 hover:text-[#92140C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C]"
                >
                  <Phone className="h-3.5 w-3.5" /> {appt.phone}
                </a>
                <a
                  href={whatsappLink(appt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  <MessageSquare className="h-3.5 w-3.5" /> WhatsApp
                </a>
                {appt.email && (
                  <a
                    href={`mailto:${appt.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:border-red-200 hover:text-[#92140C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C]"
                  >
                    <Mail className="h-3.5 w-3.5" /> {appt.email}
                  </a>
                )}
                <span className="ml-auto flex items-center gap-2">
                  {busyId === appt.id && <Loader2 className="h-4 w-4 animate-spin text-[#92140C]" aria-hidden="true" />}
                  <label htmlFor={`status-${appt.id}`} className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Status
                  </label>
                  <select
                    id={`status-${appt.id}`}
                    value={(appt.status || '').toUpperCase()}
                    disabled={busyId === appt.id}
                    onChange={(e) => changeStatus(appt, e.target.value)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#92140C] disabled:opacity-50"
                  >
                    {!STATUSES.includes((appt.status || '').toUpperCase()) && (
                      <option value={(appt.status || '').toUpperCase()}>{humanizeStatus(appt.status)}</option>
                    )}
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {humanizeStatus(s)}
                      </option>
                    ))}
                  </select>
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
