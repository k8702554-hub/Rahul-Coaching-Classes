import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Sparkles, MessageCircle, Phone } from 'lucide-react';
import { FAQS, INSTITUTE_INFO } from '../data/coachingData';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-20 bg-[#F8FAFC] relative overflow-hidden border-t border-slate-200/60">
      {/* Background blurs */}
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-teal-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 border border-blue-200 text-[#0B3D91] rounded-full text-xs font-extrabold uppercase tracking-wider mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-[#00C2A8]" />
            <span>Got Questions?</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-[#0B3D91] font-heading tracking-tight mb-4">
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B3D91] to-[#00C2A8]">Questions</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base">
            Everything you need to know about admissions, batches, study materials, and Rahul Sir&apos;s teaching methodology.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4 mb-12">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                id={`faq-item-${index}`}
                className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-[#00C2A8] shadow-md ring-1 ring-[#00C2A8]/30'
                    : 'border-slate-200/80 shadow-xs hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-slate-900 font-heading">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? 'bg-[#0B3D91] text-white rotate-180' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100 bg-slate-50/50 animate-in fade-in duration-150">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Box */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-base font-bold text-slate-900 font-heading">
              Have a specific question about your syllabus or batch timing?
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Talk directly with Rahul Sir today for one-on-one academic counseling.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              id="faq-call-btn"
              href={`tel:${INSTITUTE_INFO.phone}`}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-[#0B3D91] rounded-xl font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{INSTITUTE_INFO.phone}</span>
            </a>
            <a
              id="faq-whatsapp-btn"
              href={`https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${encodeURIComponent('Hello Rahul Sir, I have a question regarding Chemistry coaching.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-[#22C55E] hover:bg-[#1eb054] text-white rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
