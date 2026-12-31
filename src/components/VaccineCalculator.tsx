import React, { useState } from 'react';
import { CLINIC_INFO } from '../data/clinicData';
import { WhatsAppIcon } from './SocialButtons';
import { Syringe, Calendar, CheckCircle2, ShieldAlert, Calculator } from 'lucide-react';

export const VaccineCalculator: React.FC = () => {
  const [petCategory, setPetCategory] = useState<'puppy' | 'kitten' | 'adult_dog' | 'adult_cat'>('puppy');
  const [ageWeeks, setAgeWeeks] = useState<number>(8);

  const calculateSchedule = () => {
    if (petCategory === 'puppy') {
      return [
        { week: '6 - 8 Weeks', vaccine: 'First Core 7-in-1 (DHPPi + Lepto) + Deworming', status: ageWeeks >= 8 ? 'Due Now / Past' : 'Upcoming' },
        { week: '10 - 12 Weeks', vaccine: 'Booster 7-in-1 + Coronavirus / Kennel Cough', status: ageWeeks >= 12 ? 'Due Now / Past' : 'Upcoming' },
        { week: '14 - 16 Weeks', vaccine: 'Final Puppy 7-in-1 + WHO Anti-Rabies', status: ageWeeks >= 16 ? 'Due Now / Past' : 'Upcoming' },
        { week: 'Annual', vaccine: 'Booster 7-in-1 + Anti-Rabies (Every 12 Months)', status: 'Annual Renewal' }
      ];
    } else if (petCategory === 'kitten') {
      return [
        { week: '8 - 9 Weeks', vaccine: 'First Tricat / FVRCP (3-in-1) + Deworming', status: ageWeeks >= 9 ? 'Due Now / Past' : 'Upcoming' },
        { week: '12 - 13 Weeks', vaccine: 'Second Tricat / FVRCP Booster + Anti-Rabies', status: ageWeeks >= 13 ? 'Due Now / Past' : 'Upcoming' },
        { week: '16 Weeks', vaccine: 'Final Kitten Health Certification', status: ageWeeks >= 16 ? 'Due Now / Past' : 'Upcoming' },
        { week: 'Annual', vaccine: 'Annual Tricat 3-in-1 + Rabies Renewal', status: 'Annual Renewal' }
      ];
    } else if (petCategory === 'adult_dog') {
      return [
        { week: 'Every 12 Months', vaccine: 'Annual Canine 7-in-1 Core Vaccine', status: 'Mandatory' },
        { week: 'Every 12 Months', vaccine: 'Annual Anti-Rabies Immunization', status: 'Mandatory' },
        { week: 'Every 3 Months', vaccine: 'Broad-Spectrum Internal Deworming', status: 'Recommended' },
        { week: 'Monthly', vaccine: 'Topical Flea & Tick Spot-On Prevention', status: 'Recommended' }
      ];
    } else {
      return [
        { week: 'Every 12 Months', vaccine: 'Annual Feline Tricat (FVRCP) Core Vaccine', status: 'Mandatory' },
        { week: 'Every 12 Months', vaccine: 'Annual Anti-Rabies Immunization', status: 'Mandatory' },
        { week: 'Every 3 Months', vaccine: 'Oral Feline Deworming Dose', status: 'Recommended' },
        { week: 'Seasonal', vaccine: 'Ear Mite & Parasite Flush', status: 'Recommended' }
      ];
    }
  };

  const schedule = calculateSchedule();

  return (
    <section id="vaccine-calculator" className="scroll-mt-24 py-16 bg-[#F8FAFC] border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="brand-card bg-white rounded-[32px] p-6 sm:p-10 shadow-xl border border-slate-100">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Intro */}
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold bg-brand-50 text-brand-800 uppercase tracking-widest border border-brand-200">
                <Calculator className="w-3.5 h-3.5" />
                Interactive Pet Health Tool
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-outfit">
                Vaccination & Deworming <span className="text-[#92140C]">Schedule Calculator</span>
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Ensure your puppy, kitten, or adult pet never misses a critical immunization booster. Select your pet's category and current age to see their personalized schedule.
              </p>

              {/* Category Selector Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => setPetCategory('puppy')}
                  className={`min-h-11 p-3 rounded-xl border text-xs font-bold transition ${
                    petCategory === 'puppy'
                      ? 'bg-[#92140C] text-white border-[#92140C] shadow-md'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  🐶 Puppy (Dog)
                </button>
                <button
                  onClick={() => setPetCategory('kitten')}
                  className={`min-h-11 p-3 rounded-xl border text-xs font-bold transition ${
                    petCategory === 'kitten'
                      ? 'bg-[#92140C] text-white border-[#92140C] shadow-md'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  🐱 Kitten (Cat)
                </button>
                <button
                  onClick={() => setPetCategory('adult_dog')}
                  className={`min-h-11 p-3 rounded-xl border text-xs font-bold transition ${
                    petCategory === 'adult_dog'
                      ? 'bg-[#0F2C59] text-white border-[#0F2C59] shadow-md'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  🐕 Adult Dog (1+ Yr)
                </button>
                <button
                  onClick={() => setPetCategory('adult_cat')}
                  className={`min-h-11 p-3 rounded-xl border text-xs font-bold transition ${
                    petCategory === 'adult_cat'
                      ? 'bg-[#0F2C59] text-white border-[#0F2C59] shadow-md'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  🐈 Adult Cat (1+ Yr)
                </button>
              </div>

              {(petCategory === 'puppy' || petCategory === 'kitten') && (
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between text-xs font-bold text-slate-700">
                    <span>Current Pet Age:</span>
                    <span className="text-[#92140C] font-black">{ageWeeks} Weeks Old</span>
                  </div>
                  <input
                    type="range"
                    min="4"
                    max="24"
                    value={ageWeeks}
                    onChange={(e) => setAgeWeeks(parseInt(e.target.value))}
                    className="h-11 w-full accent-[#92140C]"
                  />
                </div>
              )}
            </div>

            {/* Right Column: Dynamic Schedule Output */}
            <div className="brand-card lg:col-span-7 bg-[#FDFBF7] p-6 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <span className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Syringe className="w-4 h-4 text-[#92140C]" />
                  <span>Calculated Vaccine Milestones</span>
                </span>
                <span className="text-[10px] bg-amber-100 text-amber-900 font-extrabold px-2.5 py-0.5 rounded-full border border-amber-200">
                  100% Cold-Chain Preserved
                </span>
              </div>

              <div className="space-y-2.5">
                {schedule.map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-3 text-xs shadow-2xs">
                    <div className="space-y-0.5">
                      <span className="font-extrabold text-[#0F2C59] block">{item.week}</span>
                      <span className="font-medium text-slate-800">{item.vaccine}</span>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black shrink-0 ${
                      item.status.includes('Due')
                        ? 'bg-red-100 text-[#92140C]'
                        : 'bg-brand-100 text-[#0F2C59]'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-between">
                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=Hello%20Dr.%20Faizi%20Pets%20Clinic,%20I%20used%20your%20online%20vaccine%20calculator%20for%20my%20${petCategory}%20and%20would%20like%20to%20book%20a%20vaccination%20appointment.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-xs font-extrabold text-[#0b2145] transition hover:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] focus-visible:ring-offset-2"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>BOOK THIS VACCINE DOSE ON WHATSAPP</span>
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
