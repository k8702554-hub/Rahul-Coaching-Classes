import React from 'react';
import { Sparkles, Phone, Award, BookOpen, Heart, Star, CheckCircle, MessageCircle } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/coachingData';

export const AboutFaculty: React.FC<{ onOpenEnrollModal: () => void }> = ({ onOpenEnrollModal }) => {
  const handleWhatsApp = () => {
    const url = `https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${encodeURIComponent('Hello Rahul Sir, I want to discuss Class 11/12 Chemistry batches and admission.')}`;
    window.open(url, '_blank');
  };

  const teachingHighlights = [
    { title: 'Zero Rote Learning', desc: 'Focus strictly on understanding thermodynamic logic, molecular geometry, and reaction pathways.' },
    { title: '3D Reaction Visualization', desc: 'Break down complex organic mechanisms step-by-step so students never forget in board exams.' },
    { title: 'NCERT Line-by-Line Decoding', desc: 'Direct mapping of high-probability board questions hidden within standard textbook statements.' },
    { title: 'Individual Student Care', desc: 'Continuous performance tracking and customized study guidance tailored to each student’s speed.' },
  ];

  return (
    <section id="about-faculty" className="py-20 bg-white relative overflow-hidden">
      {/* Background Decorative Rings */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-50 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-10 right-0 w-80 h-80 bg-teal-50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Profile Card Container */}
        <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50/40 rounded-[36px] border border-slate-200/80 shadow-xl shadow-blue-950/5 p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Rahul Sir's Visual Representation (5 cols) */}
            <div className="lg:col-span-5 flex flex-col items-center text-center">
              <div className="relative w-full max-w-sm">
                
                {/* Decorative border backdrop */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0B3D91] via-[#00C2A8] to-[#FFC107] rounded-3xl rotate-2 blur-xs opacity-70" />
                
                <div className="relative bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-white flex flex-col items-center">
                  
                  {/* Portrait Avatar */}
                  <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl bg-gradient-to-b from-blue-100 via-teal-50 to-white p-2 border-4 border-white shadow-lg relative overflow-hidden flex items-center justify-center mb-6">
                    <div className="w-full h-full rounded-xl bg-[#0B3D91]/10 flex flex-col items-center justify-center">
                      <span className="text-8xl select-none">👨‍🏫</span>
                    </div>

                    <div className="absolute bottom-2 inset-x-2 bg-[#0B3D91]/95 backdrop-blur-sm py-1.5 rounded-lg text-center">
                      <span className="text-xs font-black text-white uppercase tracking-wider">
                        Rahul Sir
                      </span>
                    </div>
                  </div>

                  {/* Badges Under Portrait */}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-[#0B3D91] text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                      The Legend of Chemistry
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-[#0B3D91] font-heading">
                    Rahul Sir
                  </h3>
                  <p className="text-xs font-bold text-[#00C2A8] uppercase tracking-widest mt-0.5 mb-4">
                    Founder & Head of Faculty
                  </p>

                  {/* Rating Tag */}
                  <div className="flex items-center gap-1 text-amber-500 bg-amber-50 px-3 py-1 rounded-full text-xs font-bold border border-amber-200">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span>4.9 / 5.0 Rating • 500+ Agra Students</span>
                  </div>
                </div>

                {/* Floating Experience Chip */}
                <div className="absolute -bottom-4 -left-4 bg-[#FFC107] text-[#0B3D91] px-4 py-2 rounded-2xl font-extrabold shadow-lg shadow-amber-500/20 text-xs sm:text-sm flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#0B3D91]" />
                  <span>15+ Years in Agra</span>
                </div>
              </div>
            </div>

            {/* Right: Detailed Biography & Methodology (7 cols) */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#00C2A8]/10 text-[#00C2A8] rounded-full text-xs font-extrabold uppercase tracking-wider mb-4 border border-[#00C2A8]/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Meet Rahul Sir</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B3D91] font-heading tracking-tight mb-6">
                Meet Rahul Sir – <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B3D91] to-[#00C2A8]">
                  The Legend of Chemistry
                </span>
              </h2>

              {/* Exact Description text from user prompt specification */}
              <div className="prose prose-slate max-w-none text-slate-600 text-base sm:text-lg leading-relaxed mb-8">
                <p className="mb-4">
                  <strong>Rahul Sir</strong> is one of Agra&apos;s most respected Chemistry educators, known for simplifying difficult concepts into easy-to-understand lessons. Thousands of students have achieved outstanding board results under his guidance.
                </p>
                <p>
                  His dedication, conceptual clarity, and student-first teaching approach have made <strong>Rahul Coaching Classes</strong> one of the most trusted coaching institutes in Agra for Class 11 and 12 CBSE &amp; ICSE aspirants.
                </p>
              </div>

              {/* Teaching Pillars Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8">
                {teachingHighlights.map((item) => (
                  <div
                    key={item.title}
                    className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:border-[#00C2A8]/60 transition-colors"
                  >
                    <div className="flex items-center gap-2 font-bold text-slate-900 text-sm mb-1 font-heading">
                      <CheckCircle className="w-4 h-4 text-[#00C2A8] shrink-0" />
                      <span>{item.title}</span>
                    </div>
                    <p className="text-xs text-slate-500 pl-6 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Call to Actions */}
              <div className="flex flex-wrap items-center gap-4 w-full">
                <button
                  id="about-faculty-enroll-btn"
                  onClick={onOpenEnrollModal}
                  className="btn-primary-gradient text-white px-7 py-3.5 rounded-xl font-extrabold text-sm shadow-md shadow-blue-950/20 flex items-center gap-2 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-[#FFC107]" />
                  <span>Join Rahul Sir&apos;s Batch</span>
                </button>

                <button
                  id="about-faculty-whatsapp-btn"
                  onClick={handleWhatsApp}
                  className="px-6 py-3.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-xl font-bold text-sm flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#22C55E]" />
                  <span>Talk with Rahul Sir</span>
                </button>

                <a
                  id="about-faculty-phone-link"
                  href={`tel:${INSTITUTE_INFO.phone}`}
                  className="px-5 py-3.5 text-slate-700 hover:text-[#0B3D91] font-bold text-sm flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#0B3D91]" />
                  <span>Direct: {INSTITUTE_INFO.phone}</span>
                </a>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
