import React from 'react';
import { DOCTORS_INFO } from '../data/clinicData';
import { Award } from 'lucide-react';
import { DoctorCard } from './DoctorCard';

interface DoctorSectionProps {
  onOpenBooking: () => void;
}

export const DoctorSection: React.FC<DoctorSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="doctor" className="relative scroll-mt-24 overflow-x-clip bg-[#F8FAFC] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold bg-brand-50 text-brand-800 uppercase tracking-wider border border-brand-200">
            <Award className="w-3.5 h-3.5" />
            Meet the vets
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 font-outfit tracking-tight">
            Meet <span className="text-[#92140C]">Our Doctors</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Two doctors, one habit in common: find the cause first, then treat it. Here is who will be looking after your pet.
          </p>
        </div>

        {/* Doctors Grid — two columns when there is enough room to hold two cards */}
        <div className="grid lg:grid-cols-2 gap-8">
          {DOCTORS_INFO.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} onOpenBooking={onOpenBooking} />
          ))}
        </div>

      </div>
    </section>
  );
};
