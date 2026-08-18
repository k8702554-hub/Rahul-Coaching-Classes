import React, { useState } from 'react';
import { Atom, Scale, Network, Flame, Zap, Layers, Compass, Timer, Dna, Sparkles, BookOpen, ChevronRight, HelpCircle } from 'lucide-react';
import { CHEMISTRY_TOPICS, ChemistryTopic } from '../data/coachingData';

const iconMap: Record<string, React.ElementType> = {
  Scale,
  Network,
  Flame,
  Zap,
  Layers,
  Compass,
  Timer,
  Dna,
};

export const ChemistryExplorer: React.FC<{ onOpenEnrollModal: () => void }> = ({ onOpenEnrollModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Physical' | 'Organic' | 'Inorganic'>('All');
  const [selectedTopic, setSelectedTopic] = useState<ChemistryTopic | null>(null);

  const filteredTopics = selectedCategory === 'All'
    ? CHEMISTRY_TOPICS
    : CHEMISTRY_TOPICS.filter((t) => t.category === selectedCategory);

  return (
    <section id="chemistry-topics" className="py-20 bg-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-blue-50/70 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-amber-50/70 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-teal-50 border border-teal-200 text-[#00C2A8] rounded-full text-xs font-extrabold uppercase tracking-wider mb-4">
            <Atom className="w-3.5 h-3.5" />
            <span>Specialized Subject Focus</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B3D91] font-heading tracking-tight mb-4">
            Pure <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B3D91] to-[#00C2A8]">Chemistry</span> Excellence
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            We don&apos;t dilute our focus with multiple subjects. RCC is Agra&apos;s single-minded sanctuary for mastering every branch of Senior Secondary Chemistry.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {(['All', 'Physical', 'Organic', 'Inorganic'] as const).map((cat) => (
              <button
                key={cat}
                id={`filter-cat-${cat.toLowerCase()}`}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0B3D91] text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {cat === 'All' ? 'All Chemistry Topics' : `${cat} Chemistry`}
              </button>
            ))}
          </div>
        </div>

        {/* Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {filteredTopics.map((topic) => {
            const IconComp = iconMap[topic.icon] || Atom;
            return (
              <div
                key={topic.id}
                id={`topic-card-${topic.id}`}
                className="group bg-[#F8FAFC] hover:bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-[#00C2A8] transition-all duration-300 flex flex-col justify-between cursor-pointer"
                onClick={() => setSelectedTopic(topic)}
              >
                <div>
                  {/* Top Category & Weightage */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md ${
                      topic.category === 'Organic'
                        ? 'bg-amber-100 text-amber-800'
                        : topic.category === 'Physical'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-teal-100 text-teal-800'
                    }`}>
                      {topic.category} • {topic.classLevel}
                    </span>

                    <span className="text-[11px] font-bold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                      {topic.boardWeightage}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200/80 text-[#0B3D91] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#0B3D91] group-hover:text-white transition-all shadow-xs">
                    <IconComp className="w-6 h-6" />
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 font-heading mb-2 group-hover:text-[#0B3D91] transition-colors">
                    {topic.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-4">
                    {topic.description}
                  </p>
                </div>

                {/* Key Concepts Chips */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {topic.keyConcepts.slice(0, 3).map((concept, i) => (
                      <span
                        key={i}
                        className="text-[10px] bg-white text-slate-600 px-2 py-0.5 rounded border border-slate-200 font-medium truncate max-w-[130px]"
                      >
                        {concept}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-[#0B3D91] group-hover:text-[#00C2A8] transition-colors">
                    <span>View Formulas &amp; Tips</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal for viewing formula & exam tips */}
        {selectedTopic && (
          <div
            id="topic-detail-modal"
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedTopic(null)}
          >
            <div
              className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-150"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold bg-blue-50 text-[#0B3D91] px-3 py-1 rounded-full uppercase">
                  {selectedTopic.category} Chemistry • {selectedTopic.classLevel}
                </span>
                <button
                  onClick={() => setSelectedTopic(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center font-bold"
                >
                  ✕
                </button>
              </div>

              <h3 className="text-2xl font-black text-[#0B3D91] font-heading mb-2">
                {selectedTopic.title}
              </h3>

              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                {selectedTopic.description}
              </p>

              {/* Formula Blueprint Card */}
              <div className="bg-slate-900 text-teal-300 p-4 rounded-2xl mb-6 font-mono text-xs overflow-x-auto border border-slate-800 shadow-inner">
                <div className="text-[10px] text-slate-400 font-sans uppercase font-bold mb-1">
                  Core Formula / Mechanism Pattern:
                </div>
                <div className="text-sm font-bold text-white py-1">
                  {selectedTopic.sampleFormula}
                </div>
              </div>

              {/* Key Exam Topics */}
              <div className="mb-6">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-2">
                  High-Scoring Board Exam Concepts:
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {selectedTopic.keyConcepts.map((c, i) => (
                    <div key={i} className="text-xs font-medium text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-200 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00C2A8]" />
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-500">
                  Board Weightage: <strong className="text-slate-900">{selectedTopic.boardWeightage}</strong>
                </span>
                <button
                  onClick={() => {
                    setSelectedTopic(null);
                    onOpenEnrollModal();
                  }}
                  className="btn-primary-gradient text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md"
                >
                  Enroll in This Module
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
