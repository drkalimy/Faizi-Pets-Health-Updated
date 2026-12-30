import React from 'react';
import { DoctorInfo } from '../types';
import { CLINIC_INFO } from '../data/clinicData';
import { GraduationCap, HeartHandshake, CheckCircle2, Calendar, Phone, AlertCircle } from 'lucide-react';

interface DoctorCardProps {
  doctor: DoctorInfo;
  onOpenBooking: () => void;
}

export const DoctorCard: React.FC<DoctorCardProps> = ({ doctor, onOpenBooking }) => {
  const hasImage = Boolean(doctor.image);
  const hasDegrees = doctor.degrees.length > 0;
  const hasSpecialties = doctor.specialties.length > 0;
  const hasBio = Boolean(doctor.bio);
  const hasPhilosophy = Boolean(doctor.consultationPhilosophy);

  return (
    <div className="bg-white rounded-[32px] p-6 sm:p-8 md:p-10 border border-slate-100 shadow-xl relative overflow-hidden flex flex-col h-full">
      <div className="flex flex-col gap-5 flex-1">

        {/* 1. Doctor Image */}
        <div className="relative rounded-2xl overflow-hidden border-2 border-slate-200 shadow-lg bg-slate-900 group">
          {hasImage ? (
            <img
              src={doctor.image}
              alt={`${doctor.name}, ${doctor.title} at Faizi Pets Health Clinic, Bahria Town Rawalpindi`}
              width={640}
              height={480}
              loading="lazy"
              className="w-full h-72 sm:h-80 object-cover object-top group-hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src.includes('images/doctor')) {
                  target.src = '/doctor.jpeg';
                } else if (target.src.includes('doctor.jpeg')) {
                  target.src = '/images/doctor/doctor.jpeg';
                }
              }}
            />
          ) : (
            <div className="w-full h-72 sm:h-80 flex flex-col items-center justify-center gap-3 bg-slate-900/80 border-2 border-dashed border-slate-600 rounded-2xl">
              <AlertCircle className="w-10 h-10 text-slate-500" />
              <span className="text-slate-400 font-bold text-sm text-center px-6 uppercase tracking-wider">Upload doctor image here</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
        </div>

        {/* 2. Full Name */}
        <div>
          <h3 className="text-2xl sm:text-3xl font-black font-outfit text-slate-900">
            {doctor.name || "[Doctor Name]"}
          </h3>
          <p className="mt-1 text-xs font-bold text-[#92140C] uppercase tracking-wider">
            {doctor.title}
          </p>
        </div>

        {/* 4. Qualifications (stacked badges) */}
        <div className="space-y-3 bg-white p-5 rounded-2xl border border-slate-200/80">
          <div className="flex items-center gap-2 text-xs font-bold text-[#0F2C59] uppercase tracking-wider mb-2">
            <GraduationCap className="w-4 h-4 text-[#92140C]" />
            <span>Academic Qualifications</span>
          </div>
          <div className="flex flex-col gap-2">
            {hasDegrees ? (
              doctor.degrees.map((deg, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-xl border border-slate-200 bg-white">
                  <div className="w-6 h-6 rounded-lg bg-red-50 text-[#92140C] font-bold flex items-center justify-center shrink-0 text-xs">
                    {idx + 1}
                  </div>
                  <div>
                    <strong className="block text-slate-900 font-bold text-xs sm:text-sm">{deg.abbr}</strong>
                    <span className="block text-slate-500 text-xs">{deg.full}</span>
                    <span className="block text-slate-500 text-xs">{deg.institution}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-slate-400 font-bold text-xs uppercase tracking-wider italic">[Qualifications to be added]</p>
            )}
          </div>
        </div>

        {/* 5. Short Introduction */}
        {hasBio ? (
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
            {doctor.bio}
          </p>
        ) : (
          <p className="text-slate-400 font-bold text-sm uppercase tracking-wider italic">[Short introduction to be added]</p>
        )}

        {/* 6. Clinical Specializations */}
        <div>
          <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-3">Clinical Specializations</h4>
          {hasSpecialties ? (
            <div className="grid sm:grid-cols-2 gap-2 text-xs font-semibold text-slate-800">
              {doctor.specialties.map((spec, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-slate-100/80 p-2.5 rounded-lg">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{spec}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-slate-100/80 p-2.5 rounded-lg">
              <span className="text-slate-400 font-bold text-xs uppercase tracking-wider italic">[Specializations to be added]</span>
            </div>
          )}
        </div>

        {/* 7. Consultation Philosophy */}
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs sm:text-sm text-amber-950 font-medium italic flex items-start gap-3">
          <HeartHandshake className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong className="block font-bold text-amber-900 not-italic uppercase text-[10px] tracking-wider mb-0.5">Consultation Philosophy</strong>
            {hasPhilosophy ? (
              <span>"{doctor.consultationPhilosophy}"</span>
            ) : (
              <span className="text-amber-800/60 not-italic font-bold">[Consultation philosophy to be added]</span>
            )}
          </div>
        </div>

        {/* 8. Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2 mt-auto">
          <button
            onClick={onOpenBooking}
            className="px-6 py-3.5 rounded-xl bg-[#92140C] hover:bg-[#7a100a] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>{doctor.bookingCtaLabel || "BOOK CONSULTATION"}</span>
          </button>

          <a
            href={`tel:${CLINIC_INFO.phoneRaw}`}
            className="px-5 py-3.5 rounded-xl border border-slate-300 text-slate-800 hover:bg-slate-100 font-bold text-sm transition-all flex items-center gap-2 bg-white"
          >
            <Phone className="w-4 h-4 text-[#92140C]" />
            <span>DIRECT CLINIC CALL</span>
          </a>
        </div>

      </div>
    </div>
  );
};