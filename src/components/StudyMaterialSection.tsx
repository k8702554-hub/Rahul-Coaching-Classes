import React, { useState } from 'react';
import { Download, FileText, Sparkles, BookOpen, CheckCircle, Search, Eye, ArrowDownToLine } from 'lucide-react';
import { STUDY_RESOURCES, StudyResource } from '../data/coachingData';

interface StudyMaterialProps {
  onOpenPreviewModal: (resource: StudyResource) => void;
  onOpenEnrollModal: () => void;
}

export const StudyMaterialSection: React.FC<StudyMaterialProps> = ({ onOpenPreviewModal, onOpenEnrollModal }) => {
  const [selectedClass, setSelectedClass] = useState<'All' | 'Class 9' | 'Class 11' | 'Class 12'>('All');
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadSuccessToast, setDownloadSuccessToast] = useState<string | null>(null);

  const subjects = ['All', 'Physics', 'Chemistry', 'Mathematics', 'Science', 'English'];
  const categories = ['All', 'Notes', 'Formula Sheets', 'Numericals', 'Practice Sheets', 'Previous Year Questions', 'NCERT Solutions'];

  const filteredResources = STUDY_RESOURCES.filter((res) => {
    const matchesClass = selectedClass === 'All' || res.classLevel === selectedClass || res.classLevel === 'All';
    const matchesSubject = selectedSubject === 'All' || res.subject === selectedSubject;
    const matchesCategory = selectedCategory === 'All' || res.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesClass && matchesSubject && matchesCategory && matchesSearch;
  });

  const handleDownload = (resource: StudyResource) => {
    // Show instant success feedback
    setDownloadSuccessToast(`Downloading "${resource.title}"... Sample PDF ready!`);
    setTimeout(() => {
      setDownloadSuccessToast(null);
    }, 4000);
    // Also trigger preview modal so student can immediately read the notes
    onOpenPreviewModal(resource);
  };

  return (
    <section id="study-material" className="py-20 bg-slate-50/70 relative overflow-hidden border-t border-slate-200/60">
      {/* Background Orbs */}
      <div className="absolute top-10 left-0 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-teal-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#00C2A8]/10 text-[#00C2A8] rounded-full text-xs font-extrabold uppercase tracking-wider mb-4 border border-[#00C2A8]/20">
            <Download className="w-3.5 h-3.5" />
            <span>Free Student Study Vault</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B3D91] font-heading tracking-tight mb-4">
            Free High-Yield <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B3D91] to-[#00C2A8]">Study Material</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Download Rahul Sir &amp; faculty curated master notes, formula cheat sheets, numerical workbooks, and previous year solved questions for Class 9, 11 &amp; 12.
          </p>
        </div>

        {/* Download Toast Notification */}
        {downloadSuccessToast && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#0B3D91] text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom border border-blue-400">
            <CheckCircle className="w-5 h-5 text-[#00C2A8]" />
            <span className="text-xs sm:text-sm font-semibold">{downloadSuccessToast}</span>
          </div>
        )}

        {/* Controls: Search, Class Filter, Subject Filter */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm mb-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            
            {/* Search Input */}
            <div className="relative w-full lg:w-96">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search notes, formulas, topics (e.g. Kinematics, Mole, Triangles)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B3D91] focus:bg-white transition-colors"
              />
            </div>

            {/* Class Filter Toggle */}
            <div className="flex items-center gap-2 w-full lg:w-auto overflow-x-auto pb-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
                Class:
              </span>
              {(['All', 'Class 9', 'Class 11', 'Class 12'] as const).map((cls) => (
                <button
                  key={cls}
                  onClick={() => setSelectedClass(cls)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    selectedClass === cls
                      ? 'bg-[#0B3D91] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cls}
                </button>
              ))}
            </div>

          </div>

          {/* Subject & Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 mt-6 pt-6 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">
              Subject:
            </span>
            {subjects.map((subj) => (
              <button
                key={subj}
                onClick={() => setSelectedSubject(subj)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedSubject === subj
                    ? 'bg-[#0B3D91] text-white shadow-xs font-bold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {subj}
              </button>
            ))}
          </div>
        </div>

        {/* Resources Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredResources.map((res) => (
            <div
              key={res.id}
              id={`resource-card-${res.id}`}
              className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[#00C2A8] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header tags */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-2.5 py-1 bg-blue-50 text-[#0B3D91] rounded-md text-[11px] font-bold uppercase tracking-wider">
                    {res.classLevel}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">
                    {res.pages} Pages • {res.fileSize}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base sm:text-lg font-bold text-slate-900 font-heading group-hover:text-[#0B3D91] transition-colors mb-2">
                  {res.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {res.description}
                </p>

                {/* Key Points Bullet List */}
                <div className="space-y-1.5 mb-6 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  {res.keyPoints.map((pt, i) => (
                    <div key={i} className="flex items-start gap-1.5 text-xs text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00C2A8] shrink-0 mt-1.5" />
                      <span className="leading-tight">{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
                <button
                  onClick={() => onOpenPreviewModal(res)}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-[#0B3D91]" />
                  <span>Preview</span>
                </button>

                <button
                  onClick={() => handleDownload(res)}
                  className="flex-1 py-2.5 btn-primary-gradient text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer hover:scale-[1.02]"
                >
                  <Download className="w-4 h-4 text-[#FFC107]" />
                  <span>Download</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
