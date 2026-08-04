import React, { useState, useEffect } from 'react';
import { CLINIC_INFO, CLINIC_SERVICES } from '../data/clinicData';
import { AppointmentFormData } from '../types';
import { Calendar, Clock, User, Phone, Dog, MessageSquare, CheckCircle2, Sparkles, Send, MapPin, ShieldCheck } from 'lucide-react';

interface AppointmentSectionProps {
  preselectedService?: string;
  onClearPreselectedService?: () => void;
}

export const AppointmentSection: React.FC<AppointmentSectionProps> = ({
  preselectedService,
  onClearPreselectedService
}) => {
  const [formData, setFormData] = useState<AppointmentFormData>({
    ownerName: '',
    phone: '',
    petName: '',
    petType: 'Dog',
    service: preselectedService || 'Treatment & Consultation',
    preferredDate: '',
    preferredTime: '10:00 AM',
    notes: ''
  });

  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Construct professional WhatsApp message
    const dateText = formData.preferredDate || 'As soon as possible / Next available slot';
    const timeText = formData.preferredTime || 'Flexible';
    
    const message = `🐾 *APPOINTMENT REQUEST — FAIZI PETS HEALTH CLINIC* 🐾\n\n` +
      `👤 *Owner Name:* ${formData.ownerName}\n` +
      `📞 *Phone Number:* ${formData.phone}\n` +
      `🐶 *Pet Name:* ${formData.petName || 'N/A'} (${formData.petType})\n` +
      `🩺 *Service Requested:* ${formData.service}\n` +
      `📅 *Preferred Date:* ${dateText}\n` +
      `⏰ *Preferred Time:* ${timeText}\n` +
      (formData.notes ? `📝 *Notes / Symptoms:* ${formData.notes}\n` : '') +
      `\n📍 *Location:* ${CLINIC_INFO.fullAddress}\n` +
      `Please confirm slot availability at your earliest convenience. Thank you!`;

    // Encode for WhatsApp Web/App click-to-chat
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodedMessage}`;

    // Open WhatsApp directly without any intermediate preview screen
    const win = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (!win) {
      window.location.href = whatsappUrl;
    }
  };

  return (
    <section id="booking" className="py-20 bg-gradient-to-b from-[#F8FAFC] via-[#F1F5F9] to-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold bg-sky-100 text-sky-700 uppercase tracking-widest border border-sky-200">
            <Calendar className="w-3.5 h-3.5" />
            Instant WhatsApp Confirmation
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 font-outfit tracking-tight">
            Book an <span className="text-[#92140C]">Appointment</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Fill out your pet's details below to generate an automated WhatsApp booking request directly to our 24/7 reception desk.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Side Info Panel */}
          <div className="lg:col-span-5 bg-[#0F2C59] text-white rounded-3xl p-8 sm:p-10 shadow-2xl space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-600/20 rounded-full blur-2xl"></div>

            <div className="space-y-4 relative z-10">
              <span className="px-3 py-1 bg-amber-400 text-slate-950 font-black text-[10px] uppercase tracking-wider rounded-md inline-block">
                OPEN 24 HOURS / 7 DAYS
              </span>
              <h3 className="text-2xl sm:text-3xl font-black font-outfit leading-tight text-white">
                Fast, Easy & Direct Booking
              </h3>
              <p className="text-blue-100 text-sm leading-relaxed">
                No passwords, no complicated portals. Our reception desk receives your appointment details on WhatsApp instantly and responds within minutes to confirm your preferred time slot.
              </p>
            </div>

            {/* Direct Contact Numbers */}
            <div className="space-y-4 pt-4 border-t border-blue-800/80 relative z-10">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-900/80 border border-blue-700 flex items-center justify-center shrink-0 text-amber-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-blue-200 block font-medium">Emergency Helpline & Phone</span>
                  <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="text-lg font-black text-white hover:text-amber-300 font-outfit">
                    {CLINIC_INFO.phoneFormatted}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-900/80 border border-blue-700 flex items-center justify-center shrink-0 text-emerald-400">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-blue-200 block font-medium">WhatsApp Direct Chat</span>
                  <a href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="text-base font-bold text-emerald-300 hover:underline">
                    0339-7111786
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-900/80 border border-blue-700 flex items-center justify-center shrink-0 text-amber-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-blue-200 block font-medium">Clinic Address</span>
                  <p className="text-xs font-semibold text-white">
                    {CLINIC_INFO.fullAddress}
                  </p>
                </div>
              </div>
            </div>

            {/* Quality Guarantees */}
            <div className="p-4 rounded-2xl bg-blue-900/50 border border-blue-800 text-xs text-blue-100 space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <ShieldCheck className="w-4 h-4" />
                <span>What Happens Next?</span>
              </div>
              <p>
                When you hit <strong>Submit & Open WhatsApp</strong>, a formatted text message will open on your phone or computer. Simply tap send and our staff will reply immediately.
              </p>
            </div>

          </div>

          {/* Right Side Appointment Form */}
          <div id="booking-form" className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200/90 relative scroll-mt-24 sm:scroll-mt-28">
            <form onSubmit={handleSubmit} className="space-y-5">
                
                {preselectedService && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-[#92140C] font-bold flex items-center justify-between">
                    <span>Selected Service: {preselectedService}</span>
                    {onClearPreselectedService && (
                      <button type="button" onClick={onClearPreselectedService} className="underline text-slate-600 hover:text-slate-900">
                        Change
                      </button>
                    )}
                  </div>
                )}

                {/* Owner & Phone Row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-[#92140C]" />
                      <span>Pet Owner Full Name *</span>
                    </label>
                    <input
                      type="text"
                      name="ownerName"
                      value={formData.ownerName}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Hassan Ahmed"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#92140C] text-sm text-slate-800 bg-[#FDFBF7]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-[#92140C]" />
                      <span>Phone / WhatsApp Number *</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="e.g. 0333 1234567"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#92140C] text-sm text-slate-800 bg-[#FDFBF7]"
                    />
                  </div>
                </div>

                {/* Pet Name & Pet Type Row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                      <Dog className="w-3.5 h-3.5 text-[#92140C]" />
                      <span>Pet Name</span>
                    </label>
                    <input
                      type="text"
                      name="petName"
                      value={formData.petName}
                      onChange={handleChange}
                      placeholder="e.g. Max or Bella"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#92140C] text-sm text-slate-800 bg-[#FDFBF7]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Pet Species / Type *
                    </label>
                    <select
                      name="petType"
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
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Service Requested *
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#92140C] text-sm text-slate-800 bg-[#FDFBF7]"
                  >
                    {CLINIC_SERVICES.map(s => (
                      <option key={s.id} value={s.title}>{s.title} ({s.subtitle})</option>
                    ))}
                    <option value="Emergency Care">Emergency Care (Immediate Response)</option>
                    <option value="General Check-up & Consultation">General Health Consultation</option>
                  </select>
                </div>

                {/* Date & Time Row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#92140C]" />
                      <span>Preferred Date</span>
                    </label>
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#92140C] text-sm text-slate-800 bg-[#FDFBF7]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#92140C]" />
                      <span>Preferred Time Slot</span>
                    </label>
                    <select
                      name="preferredTime"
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
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Reason for Visit / Symptoms (Optional)
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={2}
                    placeholder="Briefly describe your pet's symptoms or special requirements..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#92140C] text-sm text-slate-800 bg-[#FDFBF7]"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#92140C] hover:bg-[#7a100a] text-white font-extrabold text-base shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2.5 active:scale-95 cursor-pointer mt-2"
                >
                  <Send className="w-5 h-5" />
                  <span>GENERATE WHATSAPP APPOINTMENT</span>
                </button>

                <p className="text-center text-[11px] text-slate-500">
                  ⚡ Instantly connects you with Faizi Pets reception desk at 0339-7111786.
                </p>

              </form>

          </div>

        </div>

      </div>
    </section>
  );
};
