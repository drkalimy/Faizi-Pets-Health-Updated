import React, { useState, useEffect } from 'react';
import { CLINIC_INFO, CLINIC_SERVICES } from '../data/clinicData';
import { AppointmentFormData } from '../types';
import { Calendar, Clock, User, Phone, Dog, CheckCircle2, MapPin, ShieldCheck, Loader2, AlertCircle, Mail } from 'lucide-react';
import { createAppointment, ApiError } from '../lib/api';
import { WhatsAppIcon } from './SocialButtons';

interface AppointmentSectionProps {
  preselectedService?: string;
  onClearPreselectedService?: () => void;
}

export const AppointmentSection: React.FC<AppointmentSectionProps> = ({
  preselectedService,
  onClearPreselectedService
}) => {
  const [formData, setFormData] = useState<AppointmentFormData & { email: string }>({
    ownerName: '',
    phone: '',
    email: '',
    petName: '',
    petType: 'Dog',
    service: preselectedService || 'Treatment & Consultation',
    preferredDate: '',
    preferredTime: '09:00 AM - 12:00 PM',
    notes: ''
  });
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const buildWhatsAppUrl = () => {
    const dateText = formData.preferredDate || 'As soon as possible / Next available slot';
    const timeText = formData.preferredTime || 'Flexible';
    const message = `\u{1F43E} *APPOINTMENT REQUEST \u2014 FAIZI PETS HEALTH CLINIC* \u{1F43E}\n\n` +
      `*Owner Name:* ${formData.ownerName}\n` +
      `*Phone Number:* ${formData.phone}\n` +
      (formData.email ? `*Email:* ${formData.email}\n` : '') +
      `*Pet Name:* ${formData.petName || 'N/A'} (${formData.petType})\n` +
      `*Service Requested:* ${formData.service}\n` +
      `*Preferred Date:* ${dateText}\n` +
      `*Preferred Time:* ${timeText}\n` +
      (formData.notes ? `*Notes / Symptoms:* ${formData.notes}\n` : '') +
      `\n*Location:* ${CLINIC_INFO.fullAddress}\n` +
      `Please confirm slot availability at your earliest convenience. Thank you!`;
    return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitState === 'submitting') return;

    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.ownerName.trim() || phoneDigits.length < 7) {
      setSubmitState('error');
      setSubmitMessage('Please enter your name and a valid phone / WhatsApp number so we can confirm your slot.');
      setWhatsappUrl(buildWhatsAppUrl());
      return;
    }
    if (!formData.petName.trim()) {
      setSubmitState('error');
      setSubmitMessage("Please enter your pet's name so our reception desk can prepare for your visit.");
      return;
    }
    if (!formData.preferredDate) {
      setSubmitState('error');
      setSubmitMessage('Please choose a preferred date. We are open 24/7, so today is fine for emergencies.');
      return;
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setSubmitState('error');
      setSubmitMessage('That email address does not look valid — please check it or leave it blank.');
      setWhatsappUrl(buildWhatsAppUrl());
      return;
    }

    setSubmitState('submitting');
    setSubmitMessage('');
    const localWhatsappUrl = buildWhatsAppUrl();
    try {
      const result = await createAppointment({
        ownerName: formData.ownerName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || undefined,
        petName: formData.petName.trim(),
        petType: formData.petType,
        service: formData.service,
        preferredDate: formData.preferredDate,
        preferredTime: formData.preferredTime || undefined,
        notes: formData.notes.trim() || undefined,
      });
      setWhatsappUrl(result.whatsappUrl || localWhatsappUrl);
      setSubmitState('success');
      setSubmitMessage(
        'Your appointment request has been received. Tap the WhatsApp button below to confirm instantly with our 24/7 reception desk.',
      );
    } catch (err) {
      const apiWhatsapp =
        err instanceof ApiError && typeof err.data.whatsappUrl === 'string'
          ? err.data.whatsappUrl
          : '';
      setWhatsappUrl(apiWhatsapp || localWhatsappUrl);
      setSubmitState('error');
      const fieldError =
        err instanceof ApiError && Array.isArray(err.data.issues) && err.data.issues[0]?.message
          ? String(err.data.issues[0].message)
          : '';
      setSubmitMessage(
        fieldError ||
        (err instanceof ApiError && err.status === 503
          ? 'Online booking is temporarily unavailable, but you can still book instantly on WhatsApp below — your details are already filled in.'
          : 'We could not save your request online just now, but you can still book instantly on WhatsApp below — your details are already filled in.'),
      );
    }
  };

  return (
    <section id="booking" className="py-20 bg-gradient-to-b from-[#F8FAFC] via-[#F1F5F9] to-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold bg-brand-50 text-brand-800 uppercase tracking-widest border border-brand-200">
            <Calendar className="w-3.5 h-3.5" />
            Instant WhatsApp Confirmation
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 font-outfit tracking-tight">
            Book an <span className="text-[#92140C]">Appointment</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Fill out your pet's details below to book with our 24/7 reception desk — we save your request and give you a one-tap WhatsApp confirmation.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Side Info Panel */}
          <div className="paw-pattern lg:col-span-5 bg-[#0F2C59] text-white rounded-3xl p-8 sm:p-10 shadow-2xl space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>

            <div className="space-y-4 relative z-10">
              <span className="px-3 py-1 bg-amber-400 text-slate-950 font-black text-[10px] uppercase tracking-wider rounded-md inline-block">
                OPEN 24 HOURS / 7 DAYS
              </span>
              <h3 className="text-2xl sm:text-3xl font-black font-outfit leading-tight text-white">
                Fast, Easy & Direct Booking
              </h3>
              <p className="text-slate-200 text-sm leading-relaxed">
                No passwords, no complicated portals. Submit the form and confirm on WhatsApp — our reception desk responds to confirm your preferred time slot.
              </p>
            </div>

            {/* Direct Contact Numbers */}
            <div className="space-y-4 pt-4 border-t border-white/15 relative z-10">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 text-amber-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-300 block font-medium">Emergency Helpline & Phone</span>
                  <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="inline-flex min-h-11 items-center text-lg font-black text-white hover:text-amber-300 font-outfit">
                    {CLINIC_INFO.phoneFormatted}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 text-amber-300">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-300 block font-medium">WhatsApp Direct Chat</span>
                  <a href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-base font-bold text-amber-300 hover:underline">
                    0339-7111786
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 text-amber-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-300 block font-medium">Clinic Address</span>
                  <p className="text-xs font-semibold text-white">
                    {CLINIC_INFO.fullAddress}
                  </p>
                </div>
              </div>
            </div>

            {/* Quality Guarantees */}
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 text-xs text-slate-200 space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <ShieldCheck className="w-4 h-4" />
                <span>What Happens Next?</span>
              </div>
              <p>
                When you submit, your request is saved for our reception desk and a WhatsApp button appears with your details pre-filled. Tap it, press send, and our staff will reply to confirm.
              </p>
            </div>

          </div>

          {/* Right Side Appointment Form */}
          <div id="booking-form" className="brand-card lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200/90 relative scroll-mt-24 sm:scroll-mt-28">
            <form onSubmit={handleSubmit} className="space-y-5">
                
                {preselectedService && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-[#92140C] font-bold flex items-center justify-between">
                    <span>Selected Service: {preselectedService}</span>
                    {onClearPreselectedService && (
                      <button type="button" onClick={onClearPreselectedService} className="inline-flex min-h-11 items-center px-2 underline text-slate-600 hover:text-slate-900">
                        Change
                      </button>
                    )}
                  </div>
                )}

                {/* Owner & Phone Row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="appt-ownerName" className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-[#92140C]" />
                      <span>Pet Owner Full Name *</span>
                    </label>
                    <input
                      type="text"
                      id="appt-ownerName" name="ownerName"
                      value={formData.ownerName}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Hassan Ahmed"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#92140C] text-sm text-slate-800 bg-[#FDFBF7]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="appt-phone" className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-[#92140C]" />
                      <span>Phone / WhatsApp Number *</span>
                    </label>
                    <input
                      type="tel"
                      id="appt-phone" name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="e.g. 0333 1234567"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#92140C] text-sm text-slate-800 bg-[#FDFBF7]"
                    />
                  </div>
                </div>


                {/* Email (optional) */}
                <div className="space-y-1.5">
                  <label htmlFor="appt-email" className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-[#92140C]" />
                    <span>Email (Optional)</span>
                  </label>
                  <input
                    id="appt-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    placeholder="e.g. you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#92140C] text-sm text-slate-800 bg-[#FDFBF7]"
                  />
                </div>

                {/* Pet Name & Pet Type Row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="appt-petName" className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                      <Dog className="w-3.5 h-3.5 text-[#92140C]" />
                      <span>Pet Name *</span>
                    </label>
                    <input
                      type="text"
                      id="appt-petName" name="petName"
                      value={formData.petName}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Max or Bella"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#92140C] text-sm text-slate-800 bg-[#FDFBF7]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="appt-petType" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Pet Species / Type *
                    </label>
                    <select
                      id="appt-petType" name="petType"
                      value={formData.petType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#92140C] text-sm text-slate-800 bg-[#FDFBF7]"
                    >
                      <option value="Dog">Dog / Canine</option>
                      <option value="Cat">Cat / Feline</option>
                      <option value="Bird">Bird / Avian</option>
                      <option value="Rabbit / Rodent">Rabbit or Small Rodent</option>
                      <option value="Exotic">Exotic Pet</option>
                      <option value="Large Animal / Farm">Large Animal / Farm</option>
                    </select>
                  </div>
                </div>

                {/* Service Selection */}
                <div className="space-y-1.5">
                  <label htmlFor="appt-service" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Service Requested *
                  </label>
                  <select
                    id="appt-service" name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#92140C] text-sm text-slate-800 bg-[#FDFBF7]"
                  >
                    {CLINIC_SERVICES.map(s => (
                      <option key={s.id} value={s.title}>{s.title} ({s.subtitle})</option>
                    ))}
                    {formData.service &&
                      !CLINIC_SERVICES.some((svc) => svc.title === formData.service) &&
                      formData.service !== 'Emergency Care' &&
                      formData.service !== 'General Check-up & Consultation' && (
                        <option value={formData.service}>{formData.service}</option>
                      )}
                    <option value="Emergency Care">Emergency Care (Immediate Response)</option>
                    <option value="General Check-up & Consultation">General Health Consultation</option>
                  </select>
                </div>

                {/* Date & Time Row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="appt-preferredDate" className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#92140C]" />
                      <span>Preferred Date *</span>
                    </label>
                    <input
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      id="appt-preferredDate" name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#92140C] text-sm text-slate-800 bg-[#FDFBF7]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="appt-preferredTime" className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#92140C]" />
                      <span>Preferred Time Slot</span>
                    </label>
                    <select
                      id="appt-preferredTime" name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#92140C] text-sm text-slate-800 bg-[#FDFBF7]"
                    >
                      <option value="09:00 AM - 12:00 PM">Morning (09:00 AM - 12:00 PM)</option>
                      <option value="12:00 PM - 04:00 PM">Afternoon (12:00 PM - 04:00 PM)</option>
                      <option value="04:00 PM - 09:00 PM">Evening (04:00 PM - 09:00 PM)</option>
                      <option value="Night / Emergency (24/7)">Late Night / Emergency (24/7)</option>
                    </select>
                  </div>
                </div>

                {/* Additional Notes */}
                <div className="space-y-1.5">
                  <label htmlFor="appt-notes" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Reason for Visit / Symptoms (Optional)
                  </label>
                  <textarea
                    id="appt-notes" name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={2}
                    placeholder="Briefly describe your pet's symptoms or special requirements..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#92140C] text-sm text-slate-800 bg-[#FDFBF7]"
                  ></textarea>
                </div>

                {/* Submission status */}
                {submitState === 'success' && (
                  <div role="status" className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 space-y-3">
                    <p className="flex items-start gap-2 text-sm font-semibold">
                      <CheckCircle2 className="w-5 h-5 text-[#92140C] shrink-0" />
                      <span>{submitMessage}</span>
                    </p>
                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3.5 rounded-xl bg-[#25D366] hover:brightness-95 text-[#0b2145] font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#128C4B] focus-visible:ring-offset-2"
                      >
                        <WhatsAppIcon className="w-5 h-5" />
                        CONFIRM ON WHATSAPP
                      </a>
                    )}
                  </div>
                )}
                {submitState === 'error' && (
                  <div role="alert" className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 space-y-3">
                    <p className="flex items-start gap-2 text-sm font-semibold">
                      <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                      <span>{submitMessage}</span>
                    </p>
                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3.5 rounded-xl bg-[#25D366] hover:brightness-95 text-[#0b2145] font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#128C4B] focus-visible:ring-offset-2"
                      >
                        <WhatsAppIcon className="w-5 h-5" />
                        BOOK ON WHATSAPP INSTEAD
                      </a>
                    )}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  aria-busy={submitState === 'submitting'}
                  className="w-full py-4 rounded-xl bg-[#92140C] hover:bg-[#7a100a] disabled:opacity-70 disabled:cursor-wait text-white font-extrabold text-base shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2.5 active:scale-95 cursor-pointer mt-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] focus-visible:ring-offset-2"
                >
                  {submitState === 'submitting' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>SENDING YOUR REQUEST…</span>
                    </>
                  ) : (
                    <>
                      <Calendar className="w-5 h-5" aria-hidden="true" />
                      <span>{submitState === 'success' ? 'SEND ANOTHER REQUEST' : 'BOOK APPOINTMENT'}</span>
                    </>
                  )}
                </button>

                <p className="text-center text-[11px] text-slate-500">
                  Instantly connects you with Faizi Pets reception desk at 0339-7111786.
                </p>

              </form>

          </div>

        </div>

      </div>
    </section>
  );
};
