import React from 'react';
import { Sparkles, MessageCircle, ArrowRight, Download, CheckCircle, Flame, Star, Atom } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/coachingData';
import { ChemistryCanvas } from './ChemistryCanvas';

interface HeroProps {
  onOpenEnrollModal: () => void;
  onOpenStudyMaterialModal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenEnrollModal }) => {
  const handleWhatsApp = () => {
    const url = `https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${encodeURIComponent(INSTITUTE_INFO.defaultWhatsAppMessage)}`;
    window.open(url, '_blank');
  };

  const scrollToStudyMaterial = () => {
    const el = document.getElementById('study-material');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero-section" className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-white to-[#F8FAFC] py-12 lg:py-20">
      {/* Interactive Chemistry Molecular Canvas */}
      <ChemistryCanvas />

      {/* Decorative Glow Orbs */}
      <div className="absolute top-10 right-[-100px] w-[500px] h-[500px] bg-blue-100/60 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-[-80px] w-[450px] h-[450px] bg-teal-100/60 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-[300px] h-[300px] bg-amber-100/40 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Copy & Actions (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Top Badge */}
            <div
              id="hero-badge-pill"
              className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full mb-6 border border-blue-200/80 shadow-sm"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#00C2A8] animate-pulse" />
              <span className="text-xs font-extrabold text-[#0B3D91] uppercase tracking-wider font-heading">
                Pioneer In Quality Education
              </span>
              <span className="bg-[#0B3D91] text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                Class 9, 11 & 12 • CBSE & ICSE
              </span>
            </div>

            {/* Main Headline */}
            <h1
              id="hero-headline"
              className="text-4xl sm:text-5xl lg:text-[60px] font-black leading-[1.1] tracking-tight text-[#0B3D91] font-heading mb-6"
            >
              Excellence in Education <br />
              <span className="text-slate-800">under </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B3D91] via-[#00A896] to-[#00C2A8] drop-shadow-sm">
                Rahul Sir&apos;s Mentorship
              </span>
            </h1>

            {/* Subheading */}
            <p
              id="hero-subheading"
              className="text-base sm:text-xl text-slate-600 mb-8 max-w-2xl leading-relaxed font-normal"
            >
              Agra&apos;s trusted coaching institute for <strong className="text-slate-800 font-semibold">Class 9 (English, Maths, Science)</strong> and <strong className="text-slate-800 font-semibold">Class 11 &amp; 12 (Physics &amp; Chemistry)</strong> for CBSE &amp; ICSE. Experience crystal-clear conceptual teaching, structured problem solving, and guaranteed academic excellence.
            </p>

            {/* Value Highlights Pill Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-10 w-full max-w-xl text-xs font-semibold text-slate-700">
              <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm px-3 py-2 rounded-xl border border-slate-200/60 shadow-xs">
                <CheckCircle className="w-4 h-4 text-[#00C2A8] shrink-0" />
                <span>30+ Yrs Academic Excellence</span>
              </div>
              <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm px-3 py-2 rounded-xl border border-slate-200/60 shadow-xs">
                <CheckCircle className="w-4 h-4 text-[#00C2A8] shrink-0" />
                <span>98% Board Success Rate</span>
              </div>
              <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm px-3 py-2 rounded-xl border border-slate-200/60 shadow-xs col-span-2 sm:col-span-1">
                <CheckCircle className="w-4 h-4 text-[#00C2A8] shrink-0" />
                <span>Small Focused Batches</span>
              </div>
            </div>

            {/* Three CTA Buttons */}
            <div id="hero-cta-group" className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              {/* Button 1: Enroll Now */}
              <button
                id="hero-btn-enroll"
                onClick={onOpenEnrollModal}
                className="btn-primary-gradient text-white px-7 py-4 rounded-xl font-extrabold text-sm sm:text-base shadow-xl shadow-blue-950/20 flex items-center justify-center gap-2.5 transition-all cursor-pointer w-full sm:w-auto"
              >
                <Sparkles className="w-5 h-5 text-[#FFC107]" />
                <span>Enroll Now</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              {/* Button 2: Get Free Study Material */}
              <button
                id="hero-btn-material"
                onClick={scrollToStudyMaterial}
                className="px-6 py-4 bg-white/90 hover:bg-white text-[#0B3D91] border-2 border-blue-900/20 hover:border-[#0B3D91] rounded-xl font-bold text-sm sm:text-base shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 w-full sm:w-auto cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#00C2A8]" />
                <span>Get Free Study Material</span>
              </button>

              {/* Button 3: WhatsApp Now */}
              <button
                id="hero-btn-whatsapp"
                onClick={handleWhatsApp}
                className="px-6 py-4 bg-[#22C55E] hover:bg-[#1eb054] text-white rounded-xl font-bold text-sm sm:text-base shadow-lg shadow-green-600/25 flex items-center justify-center gap-2 w-full sm:w-auto transition-all cursor-pointer hover:scale-[1.02]"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Now</span>
              </button>
            </div>

            {/* Instant phone trust note */}
            <p className="text-xs text-slate-500 mt-4 flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[#22C55E]" />
              Direct Admission Counseling Hotline: <strong className="text-[#0B3D91] font-bold">{INSTITUTE_INFO.phone}</strong> (Mon-Sat 5am-9pm | Sun 8am-1pm)
            </p>
          </div>

          {/* Right Column: Hero Visual Card (5 cols) */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Glowing Accent Ring */}
            <div className="absolute -top-6 -left-6 w-28 h-28 bg-[#FFC107]/25 rounded-full blur-2xl animate-pulse" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#00C2A8]/25 rounded-full blur-2xl animate-pulse" />

            {/* Central Glass Card */}
            <div
              id="hero-feature-card"
              className="w-full max-w-md bg-white/80 backdrop-blur-xl border border-white/90 rounded-[32px] shadow-2xl shadow-blue-950/15 p-6 sm:p-8 flex flex-col items-center text-center relative overflow-hidden"
            >
              {/* Watermark Logo in background */}
              <div className="absolute top-2 right-2 opacity-5 pointer-events-none">
                <Atom className="w-44 h-44 text-[#0B3D91]" />
              </div>

              {/* Avatar / Portrait Frame */}
              <div className="relative mb-5">
                <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-tr from-[#0B3D91] via-[#00C2A8] to-[#FFC107] p-1.5 shadow-xl">
                  <div className="w-full h-full rounded-full bg-gradient-to-b from-blue-50 to-white flex flex-col items-center justify-center overflow-hidden relative">
                    <span className="text-6xl sm:text-7xl select-none">👨‍🏫</span>
                    <div className="absolute bottom-0 inset-x-0 bg-[#0B3D91]/90 py-1 text-center">
                      <span className="text-[10px] font-extrabold text-white uppercase tracking-wider">
                        Rahul Sir
                      </span>
                    </div>
                  </div>
                </div>

                {/* Legend Tag badge */}
                <div className="absolute -bottom-2.5 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#0B3D91] to-[#00C2A8] text-white px-3.5 py-1 rounded-full text-xs font-extrabold shadow-md whitespace-nowrap flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-[#FFC107] fill-[#FFC107]" />
                  <span>The Legend of Chemistry</span>
                </div>
              </div>

              {/* Profile Details */}
              <h3 className="text-xl sm:text-2xl font-black text-[#0B3D91] font-heading mt-2 mb-1">
                Rahul Sir
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-[#00C2A8] uppercase tracking-wider mb-3">
                Agra&apos;s Best Faculty
              </p>
              <p className="text-xs sm:text-sm text-slate-600 mb-6 italic leading-relaxed max-w-xs">
                &ldquo;Simplifying difficult concepts into easy-to-understand lessons for over 30 years with proven board results.&rdquo;
              </p>

              {/* 2-Column Stats Grid */}
              <div className="grid grid-cols-2 gap-3 w-full mb-2">
                <div className="p-3.5 bg-gradient-to-br from-blue-50/80 to-white rounded-2xl border border-blue-100 shadow-xs text-center">
                  <div className="text-2xl sm:text-3xl font-black text-[#0B3D91] font-heading">5000+</div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-0.5">
                    Students Taught
                  </div>
                </div>

                <div className="p-3.5 bg-gradient-to-br from-teal-50/80 to-white rounded-2xl border border-teal-100 shadow-xs text-center">
                  <div className="text-2xl sm:text-3xl font-black text-[#00C2A8] font-heading">98%</div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-0.5">
                    Board Success
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Element 1: ⭐ 4.9/5 Rating */}
            <div
              id="hero-floating-rating"
              className="absolute -right-2 sm:-right-6 top-8 bg-white border border-amber-200 text-slate-800 px-4 py-2.5 rounded-2xl font-extrabold shadow-xl shadow-amber-500/15 rotate-3 flex items-center gap-2 animate-float"
            >
              <div className="flex items-center text-[#FFC107]">
                <Star className="w-4 h-4 fill-[#FFC107]" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-black text-slate-900 leading-none">4.9 / 5.0 Rating</span>
                <span className="text-[9px] text-slate-500 font-semibold">580+ Verified Reviews</span>
              </div>
            </div>

            {/* Floating Element 2: 🧪 Next Batch Starting */}
            <div
              id="hero-floating-batch"
              className="absolute -left-2 sm:-left-6 -bottom-6 bg-white p-3.5 rounded-2xl shadow-xl shadow-blue-900/15 border border-slate-100 flex items-center gap-3 animate-float-reverse max-w-xs"
            >
              <div className="w-10 h-10 bg-[#22C55E]/15 text-[#22C55E] flex items-center justify-center rounded-xl shrink-0 font-bold text-lg">
                🧪
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-extrabold text-slate-900">Next Fresh Batch Starting</span>
                <span className="text-[10px] text-[#0B3D91] font-bold">Limited 25 Seats per Batch</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
