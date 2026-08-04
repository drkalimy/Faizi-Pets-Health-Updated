import React from 'react';
import { DOCTORS_INFO } from '../data/clinicData';
import { Award } from 'lucide-react';
import { DoctorCard } from './DoctorCard';

interface DoctorSectionProps {
  onOpenBooking: () => void;
}

export const DoctorSection: React.FC<DoctorSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="doctor" className="py-14 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold bg-sky-100 text-sky-700 uppercase tracking-wider border border-sky-200">
            <Award className="w-3.5 h-3.5" />
            Our Veterinary Team
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 font-outfit tracking-tight">
            Meet <span className="text-[#92140C]">Our Doctors</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Dedicated to advancing pet health through microbiological precision, clinical excellence, and compassionate care.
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
