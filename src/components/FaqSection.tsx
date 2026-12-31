import React, { useState } from 'react';
import { FAQS } from '../data/clinicData';
import { Link } from 'react-router-dom';
import { ArrowRight, HelpCircle, ChevronDown, Search } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { WhatsAppIcon } from './SocialButtons';

export const FaqSection: React.FC<{ limit?: number }> = ({ limit }) => {
  const compact = typeof limit === 'number';
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'General', 'Emergency', 'Vaccinations', 'Services', 'Boarding'];

  const filteredFaqs = (compact ? FAQS.slice(0, limit) : FAQS).filter(faq => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="faq" className={`relative scroll-mt-24 overflow-x-clip bg-white ${compact ? 'py-14 sm:py-16' : 'py-20'}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold bg-brand-50 text-brand-800 uppercase tracking-widest border border-brand-200">
            <HelpCircle className="w-3.5 h-3.5" />
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 font-outfit tracking-tight">
            Questions owners <span className="text-[#92140C]">ask us most</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            The short answers. Anything else on your mind, message us — a person replies, not a bot.
          </p>
        </div>

        {/* Search Bar & Category Filters (full FAQ only) */}
        {!compact && (
        <div className="space-y-4 mb-10">
          <div className="relative max-w-lg mx-auto">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g. emergency, vaccines, boarding)..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 bg-[#FDFBF7] text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#92140C]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex min-h-11 items-center px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0F2C59] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        )}

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-sm">
              No matching questions found. Feel free to call us at 0339-7111786!
            </div>
          ) : (
            filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="brand-card bg-[#FDFBF7] rounded-2xl border border-slate-200/90 overflow-hidden transition duration-200"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F2C59] text-amber-300">
                        <HelpCircle className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-bold text-slate-900 text-base sm:text-lg font-outfit">
                        {faq.question}
                      </span>
                    </span>
                    <span className={`w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 bg-red-50 text-[#92140C]' : 'text-slate-500'}`}>
                      <ChevronDown className="w-5 h-5" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 sm:px-6 text-sm text-slate-700 leading-relaxed border-t border-slate-200/60 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {compact && (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent('Hello Faizi Pets Health Clinic, I have a question about my pet.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-extrabold text-[#0b2145] shadow-lg transition hover:brightness-95 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] focus-visible:ring-offset-2"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" /> Ask us on WhatsApp
            </a>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-extrabold text-slate-800 shadow-sm transition hover:border-red-200 hover:text-[#92140C] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] focus-visible:ring-offset-2"
            >
              Contact &amp; directions <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        )}

      </div>
    </section>
  );
};
