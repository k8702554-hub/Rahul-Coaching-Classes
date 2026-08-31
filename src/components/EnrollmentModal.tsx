import React, { useState } from 'react';
import { X, Sparkles, Send, CheckCircle2, User, Phone, BookOpen, ShieldCheck, MessageCircle } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/coachingData';

interface EnrollmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultClass?: string;
}

export const EnrollmentModal: React.FC<EnrollmentModalProps> = ({ isOpen, onClose, defaultClass = 'Class 12th' }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [studentClass, setStudentClass] = useState(
    defaultClass.includes('9') ? 'Class 9th' : defaultClass.includes('11') ? 'Class 11th' : 'Class 12th'
  );
  const [board, setBoard] = useState('CBSE');
  const [school, setSchool] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const message = `*Online Admission & Demo Booking Request*
Student Name: ${name}
Phone: ${phone}
Class: ${studentClass}
Board: ${board}
School: ${school || 'Agra School'}

I would like to book a seat / demo session in Rahul Sir's batch at Rahul Coaching Classes.`;

    const whatsappUrl = `https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      window.open(whatsappUrl, '_blank');
    }, 400);
  };

  return (
    <div
      id="enrollment-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="enrollment-modal-container"
        className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-8 animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 flex items-center justify-center font-bold transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-black text-[#0B3D91] font-heading mb-2">
              Registration Received!
            </h3>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              We have forwarded your details to Rahul Sir. Your admission counseling chat on WhatsApp has also been initiated.
            </p>
            <div className="flex flex-col gap-2">
              <button
                onClick={onClose}
                className="btn-primary-gradient text-white py-3 px-6 rounded-xl font-bold text-sm"
              >
                Close &amp; Return to Website
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Header */}
            <div className="text-left mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-[#0B3D91] rounded-full text-xs font-black uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#FFC107]" />
                <span>Admissions Open</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#0B3D91] font-heading">
                Enroll with <span className="text-[#00C2A8]">Rahul Sir</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Reserve your seat in Agra&apos;s most reputed coaching batch. Limited seats per batch.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Student Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="Enter student full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B3D91]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Mobile Number (WhatsApp) *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    placeholder="10-digit mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B3D91]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Class *
                  </label>
                  <select
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B3D91]"
                  >
                    <option value="Class 9th">Class 9th</option>
                    <option value="Class 11th">Class 11th</option>
                    <option value="Class 12th">Class 12th</option>
                    <option value="Dropper / Foundation">Dropper / Foundation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Board *
                  </label>
                  <select
                    value={board}
                    onChange={(e) => setBoard(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B3D91]"
                  >
                    <option value="CBSE">CBSE</option>
                    <option value="ICSE / ISC">ICSE / ISC</option>
                    <option value="UP Board (Eng)">UP Board</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  School Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. DPS Agra, St. Peter's, St. Conrad's"
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B3D91]"
                />
              </div>

              <button
                type="submit"
                id="modal-submit-enroll-btn"
                disabled={isSubmitting}
                className="w-full btn-primary-gradient text-white py-3.5 rounded-xl font-black text-sm sm:text-base shadow-lg shadow-blue-950/20 flex items-center justify-center gap-2 cursor-pointer transition-transform hover:scale-[1.01] mt-2"
              >
                <MessageCircle className="w-5 h-5 text-[#FFC107]" />
                <span>{isSubmitting ? 'Submitting...' : 'Confirm & Chat with Rahul Sir'}</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 text-center pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#00C2A8]" />
                <span>Zero Admission Fee for Demo Class • 100% Guaranteed Privacy</span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
