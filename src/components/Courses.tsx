import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Clock, Users, ArrowRight, BookOpen, Layers, ShieldCheck, Flame } from 'lucide-react';
import { COURSES, Course } from '../data/coachingData';

interface CoursesProps {
  onOpenEnrollModal: (preferredClass?: string) => void;
}

export const Courses: React.FC<CoursesProps> = ({ onOpenEnrollModal }) => {
  const [activeTab, setActiveTab] = useState<'All' | 'Class 9' | 'Class 11' | 'Class 12'>('All');
  const [expandedCourse, setExpandedCourse] = useState<string | null>(null);

  const filteredCourses = activeTab === 'All'
    ? COURSES
    : COURSES.filter((c) => c.classLevel === activeTab);

  return (
    <section id="courses" className="py-20 bg-[#F8FAFC] relative overflow-hidden border-t border-slate-200/60">
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-teal-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#0B3D91]/10 text-[#0B3D91] rounded-full text-xs font-extrabold uppercase tracking-wider mb-4 border border-[#0B3D91]/20">
            <BookOpen className="w-3.5 h-3.5 text-[#00C2A8]" />
            <span>Academic Programs</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B3D91] font-heading tracking-tight mb-4">
            Curated Academic <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B3D91] to-[#00C2A8]">Courses</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Meticulously planned curriculum for Class 9, Class 11 and Class 12 CBSE &amp; ICSE students targeting top academic and board excellence.
          </p>

          {/* Filter Tabs */}
          <div className="inline-flex p-1.5 bg-white rounded-2xl shadow-sm border border-slate-200 mt-8 gap-1 flex-wrap justify-center">
            {(['All', 'Class 9', 'Class 11', 'Class 12'] as const).map((tab) => (
              <button
                key={tab}
                id={`course-tab-${tab.toLowerCase().replace(' ', '-')}`}
                onClick={() => setActiveTab(tab)}
                className={`px-5 sm:px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-[#0B3D91] text-white shadow-md'
                    : 'text-slate-600 hover:text-[#0B3D91] hover:bg-slate-50'
                }`}
              >
                {tab === 'All' ? 'All Batches' : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {filteredCourses.map((course: Course) => {
            const is12 = course.classLevel === 'Class 12';
            const isExpanded = expandedCourse === course.id;

            return (
              <div
                key={course.id}
                id={`course-card-${course.id}`}
                className={`group relative bg-white/90 backdrop-blur-xl rounded-3xl p-7 sm:p-8 border transition-all duration-300 flex flex-col justify-between ${
                  is12
                    ? 'border-teal-400 shadow-xl shadow-teal-900/10 ring-2 ring-teal-400/30'
                    : 'border-slate-200/90 shadow-md hover:shadow-xl hover:border-blue-300'
                }`}
              >
                {/* Popular Tag for Class 12 */}
                {course.popular && (
                  <div className="absolute -top-3.5 right-6 bg-gradient-to-r from-[#00C2A8] to-[#0B3D91] text-white px-3.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider shadow-md flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-[#FFC107] fill-[#FFC107]" />
                    <span>Flagship Program</span>
                  </div>
                )}

                <div>
                  {/* Top Badge & Class Level */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 bg-blue-50 text-[#0B3D91] rounded-lg text-xs font-extrabold tracking-wider uppercase border border-blue-100">
                      {course.classLevel}
                    </span>
                    <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#00C2A8]" />
                      <span>{course.duration.split('(')[0]}</span>
                    </span>
                  </div>

                  {/* Course Title */}
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-heading group-hover:text-[#0B3D91] transition-colors mb-2">
                    {course.title}
                  </h3>

                  {/* Subjects Pill Badges */}
                  {course.subjects && (
                    <div className="flex flex-wrap items-center gap-1.5 mb-4">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1">Subjects:</span>
                      {course.subjects.map((subj) => (
                        <span key={subj} className="px-2.5 py-0.5 bg-teal-50 text-teal-800 border border-teal-200 rounded-md text-xs font-bold">
                          {subj}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Description */}
                  <p className="text-slate-600 text-sm leading-relaxed mb-5">
                    {course.description}
                  </p>

                  {/* Key Highlights / Features List */}
                  <div className="mb-5">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2.5">
                      Key Highlights &amp; Inclusions:
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      {course.features.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-[#00C2A8] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Collapsible Syllabus Topics */}
                  <div className="mb-6 pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between mb-2.5">
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-[#0B3D91]" />
                        <span>Syllabus Covered ({course.topics.length} Units):</span>
                      </h4>
                      <button
                        onClick={() => setExpandedCourse(isExpanded ? null : course.id)}
                        className="text-xs font-bold text-[#0B3D91] hover:text-[#00C2A8] transition-colors cursor-pointer"
                      >
                        {isExpanded ? 'Hide ▲' : 'View ▼'}
                      </button>
                    </div>

                    <div className={`grid grid-cols-1 gap-1 text-xs text-slate-600 transition-all ${
                      isExpanded ? 'max-h-96 opacity-100 overflow-y-auto' : 'max-h-20 overflow-hidden opacity-90'
                    }`}>
                      {course.topics.map((t, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0B3D91] shrink-0" />
                          <span className="truncate">{t}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom CTA Button matching prompt */}
                <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Target</span>
                    <span className="text-xs font-bold text-[#0B3D91]">{course.target}</span>
                  </div>

                  <button
                    id={`btn-course-enroll-${course.id}`}
                    onClick={() => onOpenEnrollModal(course.classLevel)}
                    className={`w-full sm:w-auto px-6 py-3 rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      is12
                        ? 'btn-primary-gradient text-white shadow-lg shadow-teal-900/20 hover:scale-105'
                        : 'bg-[#0B3D91] hover:bg-blue-900 text-white shadow-md hover:scale-105'
                    }`}
                  >
                    <span>Enroll Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Board Syllabus Trust Badge */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-slate-600">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B3D91] flex items-center justify-center font-bold shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#00C2A8]" />
            </div>
            <div>
              <p className="font-bold text-slate-900 text-sm">Strictly Aligned with Latest CBSE &amp; ICSE Rationalized Curriculum</p>
              <p className="text-slate-500">Includes all competency-based assertion-reasoning questions, case-based studies, and numericals.</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-slate-100 rounded-md font-bold text-slate-700">CBSE Board</span>
            <span className="px-3 py-1 bg-slate-100 rounded-md font-bold text-slate-700">ISC / ICSE Board</span>
          </div>
        </div>

      </div>
    </section>
  );
};
