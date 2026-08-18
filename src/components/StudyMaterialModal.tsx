import React from 'react';
import { X, Download, BookOpen, CheckCircle, FileText, Sparkles, Printer } from 'lucide-react';
import { StudyResource, SAMPLE_NOTE_PREVIEW, INSTITUTE_INFO } from '../data/coachingData';

interface StudyMaterialModalProps {
  resource: StudyResource | null;
  onClose: () => void;
  onOpenEnrollModal: () => void;
}

export const StudyMaterialModal: React.FC<StudyMaterialModalProps> = ({ resource, onClose, onOpenEnrollModal }) => {
  if (!resource) return null;

  const handlePrintOrSave = () => {
    window.print();
  };

  const handleWhatsAppDownload = () => {
    const msg = `Hello Rahul Sir, please send me the complete PDF booklet for "${resource.title}".`;
    window.open(`https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div
      id="study-material-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="study-material-modal-container"
        className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-8 animate-in zoom-in-95 duration-150 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 shrink-0">
          <div className="text-left">
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 bg-blue-100 text-[#0B3D91] rounded text-[11px] font-bold uppercase">
                {resource.classLevel}
              </span>
              <span className="px-2.5 py-0.5 bg-teal-100 text-teal-800 rounded text-[11px] font-bold uppercase">
                {resource.category}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-[#0B3D91] font-heading leading-tight">
              {resource.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center font-bold shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Document Content Reader */}
        <div className="flex-1 overflow-y-auto py-6 pr-2 text-left space-y-6">
          
          {/* Note Banner */}
          <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-4 rounded-2xl border border-blue-200/80 flex items-center justify-between gap-4">
            <div>
              <h4 className="text-xs font-bold text-[#0B3D91] uppercase tracking-wider">
                {SAMPLE_NOTE_PREVIEW.title}
              </h4>
              <p className="text-xs text-slate-500">
                {SAMPLE_NOTE_PREVIEW.subtitle} • Rahul Coaching Classes Agra
              </p>
            </div>
            <span className="text-xs font-black text-[#00C2A8] bg-white px-2.5 py-1 rounded-lg border border-teal-200 shadow-xs shrink-0">
              Verified Concept Sheet
            </span>
          </div>

          {/* Render Sections */}
          {SAMPLE_NOTE_PREVIEW.sections.map((sec, idx) => (
            <div key={idx} className="bg-[#F8FAFC] rounded-2xl p-5 border border-slate-200 shadow-xs">
              <h4 className="text-sm font-bold text-[#0B3D91] font-heading mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00C2A8]" />
                <span>{sec.heading}</span>
              </h4>
              <pre className="text-xs font-sans text-slate-700 whitespace-pre-wrap leading-relaxed bg-white p-4 rounded-xl border border-slate-100 font-mono">
                {sec.content}
              </pre>
            </div>
          ))}

          {/* Inclusions summary */}
          <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-900">
            <strong>Full Booklet Features:</strong> Includes 50+ solved numericals, CBSE 2024-25 board question solutions, step-by-step conversion roadmaps, and Rahul Sir&apos;s personal exam tricks.
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-500 text-left">
            <span>File size: {resource.fileSize} &bull; {resource.downloadCount} students downloaded</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleWhatsAppDownload}
              className="flex-1 sm:flex-none btn-primary-gradient text-white px-5 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#FFC107]" />
              <span>Get Full PDF on WhatsApp</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenEnrollModal();
              }}
              className="flex-1 sm:flex-none bg-[#0B3D91] hover:bg-blue-900 text-white px-5 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#00C2A8]" />
              <span>Enroll in Batch</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
