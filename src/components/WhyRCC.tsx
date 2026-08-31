import React from 'react';
import { Award, GraduationCap, Atom, Users, FileSpreadsheet, HelpCircle, BookOpenCheck, TrendingUp, Sparkles, CheckCircle2 } from 'lucide-react';
import { WHY_RCC_POINTS } from '../data/coachingData';

const iconMap: Record<string, React.ElementType> = {
  Award,
  GraduationCap,
  Atom,
  Users,
  FileSpreadsheet,
  HelpCircle,
  BookOpenCheck,
  TrendingUp,
};

export const WhyRCC: React.FC<{ onOpenEnrollModal: () => void }> = ({ onOpenEnrollModal }) => {
  return (
    <section id="why-rcc" className="py-20 bg-slate-50/60 relative overflow-hidden border-y border-slate-200/60">
      {/* Background Decorative Blur */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-teal-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-100/70 border border-blue-200 rounded-full text-[#0B3D91] text-xs font-extrabold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#00C2A8]" />
            <span>The RCC Difference</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B3D91] font-heading tracking-tight mb-4">
            Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B3D91] to-[#00C2A8]">Rahul Coaching Classes?</span>
          </h2>
          
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            We don&apos;t just teach subjects; we ignite conceptual passion and academic excellence. Discover the 8 pillars that have made RCC the gold standard of coaching in Agra.
          </p>
        </div>

        {/* 8 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {WHY_RCC_POINTS.map((point, index) => {
            const IconComp = iconMap[point.icon] || Sparkles;
            return (
              <div
                key={point.id}
                id={`why-card-${point.id}`}
                className="group bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#00C2A8]/50 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 relative overflow-hidden"
              >
                {/* Subtle top indicator bar */}
                <div
                  className="absolute top-0 inset-x-0 h-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: point.accent }}
                />

                <div>
                  {/* Icon & Index Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm"
                      style={{
                        backgroundColor: `${point.accent}15`,
                        color: point.accent,
                      }}
                    >
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-slate-300 font-heading">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0B3D91] transition-colors mb-2 font-heading">
                    {point.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {point.desc}
                  </p>
                </div>

                {/* Bottom checkmark feature */}
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-[#00C2A8]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Verified Classroom Standard</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner Callout */}
        <div className="bg-gradient-to-r from-[#0B3D91] to-[#082d6b] rounded-3xl p-8 sm:p-10 text-white shadow-xl shadow-blue-950/15 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col text-left max-w-2xl">
            <span className="text-xs font-bold text-[#FFC107] uppercase tracking-widest mb-1">
              Start Your Journey Today
            </span>
            <h3 className="text-2xl sm:text-3xl font-black font-heading">
              Experience the Magic of Concept-Based Learning
            </h3>
            <p className="text-blue-100 text-sm mt-2">
              Book a complimentary demo lecture and personally experience Rahul Sir&apos;s teaching methodology before taking admission.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              id="why-rcc-book-demo-btn"
              onClick={onOpenEnrollModal}
              className="bg-[#FFC107] hover:bg-amber-400 text-[#0B3D91] px-6 py-3.5 rounded-xl font-extrabold text-sm shadow-lg shadow-amber-500/20 transition-all hover:scale-105 cursor-pointer"
            >
              Book Free Demo Class
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
