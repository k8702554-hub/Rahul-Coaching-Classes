import React, { useState } from 'react';
import { Star, MessageSquare, CheckCircle, Quote, ThumbsUp, Sparkles } from 'lucide-react';
import { REVIEWS, INSTITUTE_INFO } from '../data/coachingData';
import { CartoonAvatar } from './CartoonAvatar';

export const StudentReviews: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'CBSE' | 'ICSE' | 'Parents'>('All');

  const filteredReviews = REVIEWS.filter((rev) => {
    if (filter === 'All') return true;
    if (filter === 'CBSE') return rev.tag.includes('CBSE') || rev.role.includes('CBSE');
    if (filter === 'ICSE') return rev.tag.includes('ISC') || rev.role.includes('ICSE');
    if (filter === 'Parents') return rev.tag.includes('Parent') || rev.role.includes('Parent');
    return true;
  });

  return (
    <section id="reviews" className="py-20 bg-white relative overflow-hidden">
      {/* Background blurs */}
      <div className="absolute top-10 left-1/3 w-96 h-96 bg-amber-50/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-teal-50/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-50 border border-amber-200 text-amber-800 rounded-full text-xs font-extrabold uppercase tracking-wider mb-4">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>Student &amp; Parent Endorsements</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B3D91] font-heading tracking-tight mb-4">
            What Agra Says About <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B3D91] to-[#00C2A8]">Rahul Sir</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Real feedback from Class 11 and 12 students and proud parents who experienced the transformative power of conceptual chemistry teaching.
          </p>
        </div>

        {/* Google-Style Overall Rating Summary Card */}
        <div className="bg-gradient-to-br from-slate-50 to-blue-50/50 rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm mb-12 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Rating Big Number (4 cols) */}
            <div className="md:col-span-4 flex flex-col items-center justify-center text-center md:border-r md:border-slate-200/80 pr-0 md:pr-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Overall Google Rating</span>
              </div>
              <div className="text-5xl sm:text-6xl font-black text-slate-900 font-heading tracking-tight mb-2">
                4.9<span className="text-2xl text-slate-400 font-bold">/5</span>
              </div>
              <div className="flex items-center gap-1 text-[#FFC107] mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#FFC107] text-[#FFC107]" />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-500">
                Based on {INSTITUTE_INFO.reviewCount} Verified Agra Reviews
              </span>
            </div>

            {/* Breakdown Bars (8 cols) */}
            <div className="md:col-span-8 flex flex-col justify-center space-y-2.5">
              <div className="flex items-center gap-3 text-xs font-bold text-slate-700">
                <span className="w-28 text-left shrink-0">Conceptual Clarity</span>
                <div className="flex-1 h-3 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#00C2A8] rounded-full w-[99%]" />
                </div>
                <span className="w-10 text-right">99%</span>
              </div>

              <div className="flex items-center gap-3 text-xs font-bold text-slate-700">
                <span className="w-28 text-left shrink-0">Doubt Solving</span>
                <div className="flex-1 h-3 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#0B3D91] rounded-full w-[98%]" />
                </div>
                <span className="w-10 text-right">98%</span>
              </div>

              <div className="flex items-center gap-3 text-xs font-bold text-slate-700">
                <span className="w-28 text-left shrink-0">Board Preparation</span>
                <div className="flex-1 h-3 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#FFC107] rounded-full w-[99%]" />
                </div>
                <span className="w-10 text-right">99%</span>
              </div>

              <div className="flex items-center gap-3 text-xs font-bold text-slate-700">
                <span className="w-28 text-left shrink-0">Study Material Quality</span>
                <div className="flex-1 h-3 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-[#22C55E] rounded-full w-[97%]" />
                </div>
                <span className="w-10 text-right">97%</span>
              </div>
            </div>

          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {(['All', 'CBSE', 'ICSE', 'Parents'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                filter === t
                  ? 'bg-[#0B3D91] text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {t === 'All' ? 'All Reviews' : `${t} Reviews`}
            </button>
          ))}
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              id={`review-card-${rev.id}`}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header with stars and tag */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>

                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0B3D91] border border-blue-100">
                    {rev.tag}
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-slate-700 text-sm leading-relaxed mb-6 font-normal">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-slate-100 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-slate-100 border-2 border-[#00C2A8]/60 shadow-sm flex items-center justify-center shrink-0 overflow-hidden group-hover:scale-105 transition-transform">
                  <CartoonAvatar type={rev.avatar} size="md" />
                </div>
                <div className="flex flex-col text-left">
                  <h4 className="text-sm font-bold text-slate-900 font-heading">
                    {rev.name}
                  </h4>
                  <span className="text-xs text-slate-500 font-medium">
                    {rev.role} • {rev.school}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google Badge Footer Callout */}
        <div className="text-center flex flex-col sm:flex-row items-center justify-center gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-1 font-semibold text-slate-700">
            <span className="text-blue-600 font-bold">G</span>
            <span className="text-red-500 font-bold">o</span>
            <span className="text-yellow-500 font-bold">o</span>
            <span className="text-blue-600 font-bold">g</span>
            <span className="text-green-600 font-bold">l</span>
            <span className="text-red-500 font-bold">e</span>
            <span className="ml-1">Verified Local Coaching Reviews • Agra</span>
          </div>
          <span className="hidden sm:inline text-slate-300">•</span>
          <span>100% Student Authenticity Guarantee</span>
        </div>

      </div>
    </section>
  );
};
