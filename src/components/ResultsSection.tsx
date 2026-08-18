import React from 'react';
import { Award, Trophy, Star, TrendingUp, Users, CheckCircle2, Quote, Sparkles } from 'lucide-react';
import { TOPPERS, INSTITUTE_INFO } from '../data/coachingData';
import { AnimatedCounter } from './AnimatedCounter';
import { CartoonAvatar } from './CartoonAvatar';

export const ResultsSection: React.FC<{ onOpenEnrollModal: () => void }> = ({ onOpenEnrollModal }) => {
  const stats = [
    {
      id: 'students',
      numericValue: INSTITUTE_INFO.statsNumeric.studentsTaught,
      suffix: '+',
      formatCommas: true,
      label: 'Students Taught',
      sub: 'Over 15 continuous years across Agra',
      icon: Users,
      color: '#0B3D91',
      bg: 'bg-blue-50',
    },
    {
      id: 'success',
      numericValue: INSTITUTE_INFO.statsNumeric.boardSuccess,
      suffix: '%',
      formatCommas: false,
      label: 'Board Success Rate',
      sub: 'First division & distinction results',
      icon: TrendingUp,
      color: '#00C2A8',
      bg: 'bg-teal-50',
    },
    {
      id: 'toppers',
      numericValue: INSTITUTE_INFO.statsNumeric.topPerformers,
      suffix: '+',
      formatCommas: false,
      label: '95%+ Top Performers',
      sub: 'Scoring 95 to 100 in Board Chemistry',
      icon: Trophy,
      color: '#FFC107',
      bg: 'bg-amber-50',
    },
    {
      id: 'experience',
      numericValue: INSTITUTE_INFO.statsNumeric.yearsExperience,
      suffix: '+',
      formatCommas: false,
      label: 'Years Experience',
      sub: 'Unmatched legacy of chemistry mentorship',
      icon: Award,
      color: '#22C55E',
      bg: 'bg-emerald-50',
    },
  ];

  return (
    <section id="results" className="py-20 bg-gradient-to-b from-[#F8FAFC] to-white relative overflow-hidden border-t border-slate-200/60">
      {/* Background blurs */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-50 border border-amber-200 text-amber-800 rounded-full text-xs font-extrabold uppercase tracking-wider mb-4">
            <Trophy className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span>Proven Track Record</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B3D91] font-heading tracking-tight mb-4">
            Unbeatable <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B3D91] to-[#00C2A8]">Board Results</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Numbers don&apos;t lie. For over a decade and a half, Rahul Sir&apos;s students have consistently dominated the merit lists of Agra&apos;s premier CBSE and ICSE schools.
          </p>
        </div>

        {/* 4 Large Animated Counting Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((st) => {
            const IconComponent = st.icon;
            return (
              <div
                key={st.id}
                id={`stat-card-${st.id}`}
                className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col items-center text-center group"
              >
                <div
                  className={`w-16 h-16 rounded-2xl ${st.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-xs`}
                  style={{ color: st.color }}
                >
                  <IconComponent className="w-8 h-8" />
                </div>

                <div
                  className="text-4xl sm:text-5xl font-black font-heading tracking-tight mb-2 flex items-center justify-center"
                  style={{ color: st.color }}
                >
                  <AnimatedCounter
                    target={st.numericValue}
                    suffix={st.suffix}
                    formatCommas={st.formatCommas}
                    duration={2200}
                  />
                </div>

                <div className="text-base font-bold text-slate-900 font-heading mb-1">
                  {st.label}
                </div>

                <p className="text-xs text-slate-500 leading-relaxed max-w-[200px]">
                  {st.sub}
                </p>
              </div>
            );
          })}
        </div>

        {/* Toppers Hall of Fame Grid */}
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            <div className="text-left">
              <span className="text-xs font-black text-[#00C2A8] uppercase tracking-widest">
                Hall of Fame
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#0B3D91] font-heading">
                Recent 95%+ Board Scorers
              </h3>
            </div>

            <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-xl text-xs font-bold text-[#0B3D91] border border-blue-100">
              <CheckCircle2 className="w-4 h-4 text-[#00C2A8]" />
              <span>100% Verified Board Marksheets</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TOPPERS.map((topper) => (
              <div
                key={topper.id}
                id={`topper-card-${topper.id}`}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group hover:-translate-y-1"
              >
                {/* Score Banner Top */}
                <div className="bg-gradient-to-r from-[#0B3D91] to-[#00C2A8] text-white p-3 rounded-2xl mb-5 text-center shadow-md">
                  <div className="text-xl font-black font-heading tracking-tight">
                    {topper.score}
                  </div>
                  <div className="text-[10px] font-bold text-teal-100 uppercase tracking-wider">
                    {topper.year}
                  </div>
                </div>

                {/* Topper Info */}
                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    {/* Animated Cartoon Avatar */}
                    <div className="w-14 h-14 rounded-full bg-slate-100 p-0.5 border-2 border-[#00C2A8] shadow-md shrink-0 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform">
                      <CartoonAvatar type={topper.avatar} size="md" />
                    </div>
                    <div className="flex flex-col text-left">
                      <h4 className="text-base font-bold text-slate-900 font-heading">
                        {topper.name}
                      </h4>
                      <span className="text-xs text-slate-500 font-medium">
                        {topper.school}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 italic leading-relaxed bg-slate-50 p-3.5 rounded-2xl border border-slate-100 mb-2 text-left">
                    &ldquo;{topper.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-500">
                  <span className="bg-blue-50 text-[#0B3D91] px-2.5 py-0.5 rounded-full font-extrabold">
                    {topper.board}
                  </span>
                  <span className="text-[#00C2A8] font-bold flex items-center gap-1">
                    <span>🌟</span> Verified Topper
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA to join batch */}
        <div className="text-center">
          <button
            id="btn-results-join-league"
            onClick={onOpenEnrollModal}
            className="btn-primary-gradient text-white px-8 py-4 rounded-xl font-extrabold text-sm sm:text-base shadow-xl shadow-blue-900/20 inline-flex items-center gap-2 cursor-pointer hover:scale-105"
          >
            <Sparkles className="w-5 h-5 text-[#FFC107]" />
            <span>Aim for 95%+ in Chemistry – Enroll in 2025-26 Batch</span>
          </button>
        </div>

      </div>
    </section>
  );
};

