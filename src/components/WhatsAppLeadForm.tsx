import React, { useState } from 'react';
import { MessageCircle, Send, Sparkles, CheckCircle2, Shield, Phone, User, BookOpen } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/coachingData';

export const WhatsAppLeadForm: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [studentClass, setStudentClass] = useState<'Class 9th' | 'Class 11th' | 'Class 12th' | 'Repeater / Dropper'>('Class 12th');
  const [board, setBoard] = useState<'CBSE' | 'ICSE / ISC' | 'UP Board English Medium'>('CBSE');
  const [message, setMessage] = useState('I want admission details and batch timings for Rahul Coaching Classes.');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formattedMessage = `Hello Rahul Sir,
I would like to inquire about admission and batch details.

*Student Name:* ${name || 'Prospective Student'}
*Contact Number:* ${phone || 'Not Provided'}
*Class:* ${studentClass}
*Target Board:* ${board}
*Message:* ${message}

Looking forward to your guidance!`;

    const whatsappUrl = `https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${encodeURIComponent(formattedMessage)}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    setIsSubmitting(false);
    setSubmittedSuccess(true);
  };

  return (
    <section id="whatsapp-lead" className="py-20 bg-white relative overflow-hidden">
      {/* Glow shapes */}
      <div className="absolute top-1/2 -left-20 w-80 h-80 bg-green-100/60 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/2 -right-20 w-80 h-80 bg-blue-100/60 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="bg-gradient-to-br from-slate-900 via-[#0B3D91] to-[#041d4a] rounded-[36px] p-8 sm:p-12 lg:p-14 text-white shadow-2xl shadow-blue-950/30 border border-white/10 relative overflow-hidden">
          
          {/* Subtle Background Pattern */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column: WhatsApp Value Pitch (5 cols) */}
            <div className="lg:col-span-5 flex flex-col text-left">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#22C55E]/20 text-[#22C55E] rounded-full text-xs font-black uppercase tracking-wider mb-4 border border-[#22C55E]/30 w-fit">
                <MessageCircle className="w-4 h-4" />
                <span>Instant WhatsApp Admission Desk</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black font-heading tracking-tight mb-4">
                Connect Directly with <span className="text-[#FFC107]">Rahul Sir</span>
              </h2>

              <p className="text-blue-100 text-sm sm:text-base leading-relaxed mb-6">
                Fill the quick form to initiate an instant WhatsApp chat with Rahul Sir. Get immediate batch timings, fee structures, and download links for master study material.
              </p>

              {/* Perks list */}
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-blue-100 font-medium">
                  <div className="w-6 h-6 rounded-full bg-[#22C55E]/20 text-[#22C55E] flex items-center justify-center shrink-0">
                    ✓
                  </div>
                  <span>Instant Response directly from Rahul Sir</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-blue-100 font-medium">
                  <div className="w-6 h-6 rounded-full bg-[#22C55E]/20 text-[#22C55E] flex items-center justify-center shrink-0">
                    ✓
                  </div>
                  <span>Free PDF Sample Formula Sheet on WhatsApp</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-blue-100 font-medium">
                  <div className="w-6 h-6 rounded-full bg-[#22C55E]/20 text-[#22C55E] flex items-center justify-center shrink-0">
                    ✓
                  </div>
                  <span>No Spam Guarantee • 100% Privacy Protected</span>
                </div>
              </div>

              {/* Phone info */}
              <div className="p-4 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-sm flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#22C55E] text-white flex items-center justify-center shrink-0 shadow-md">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-blue-200 uppercase font-bold">Hotline &amp; WhatsApp:</span>
                  <span className="text-base font-black text-white">{INSTITUTE_INFO.displayPhone}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Form Card (7 cols) */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-6 sm:p-8 text-slate-900 shadow-2xl">
                
                <h3 className="text-xl sm:text-2xl font-black text-[#0B3D91] font-heading mb-1 text-left">
                  Send Admission Inquiry
                </h3>
                <p className="text-xs text-slate-500 mb-6 text-left">
                  We will pre-format your details and open official WhatsApp chat instantly.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  
                  {/* Student Name */}
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
                      Student Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder="Enter student full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B3D91] focus:bg-white transition-all font-medium"
                      />
                    </div>
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
                      Mobile Number (WhatsApp) *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        pattern="[0-9]{10}"
                        placeholder="10-digit mobile number (e.g. 9876543210)"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B3D91] focus:bg-white transition-all font-medium"
                      />
                    </div>
                  </div>

                  {/* Class & Board Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
                        Class *
                      </label>
                      <select
                        value={studentClass}
                        onChange={(e) => setStudentClass(e.target.value as any)}
                        className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B3D91] focus:bg-white font-medium"
                      >
                        <option value="Class 9th">Class 9th (Eng, Maths, Sci)</option>
                        <option value="Class 11th">Class 11th (Physics, Chemistry)</option>
                        <option value="Class 12th">Class 12th (Physics, Chemistry)</option>
                        <option value="Repeater / Dropper">Repeater / Dropper</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
                        Board *
                      </label>
                      <select
                        value={board}
                        onChange={(e) => setBoard(e.target.value as any)}
                        className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B3D91] focus:bg-white font-medium"
                      >
                        <option value="CBSE">CBSE Board</option>
                        <option value="ICSE / ISC">ICSE / ISC Board</option>
                        <option value="UP Board English Medium">UP Board (English Medium)</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
                      Message / Queries
                    </label>
                    <textarea
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Hello Rahul Sir, I want Class 11/12 Chemistry admission and free study material."
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B3D91] focus:bg-white transition-all font-medium resize-none"
                    />
                  </div>

                  {/* Green WhatsApp Submit Button (Matching Prompt) */}
                  <button
                    type="submit"
                    id="whatsapp-submit-btn"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#22C55E] hover:bg-[#1eb054] text-white rounded-xl font-extrabold text-base shadow-lg shadow-green-600/30 flex items-center justify-center gap-2.5 transition-all hover:scale-[1.02] cursor-pointer"
                  >
                    <MessageCircle className="w-5 h-5 fill-white text-white" />
                    <span>Send on WhatsApp</span>
                  </button>

                </form>

                {submittedSuccess && (
                  <p className="mt-3 text-xs text-emerald-600 font-bold text-center">
                    ✓ WhatsApp opened! If chat didn&apos;t launch automatically, click again or call 7060000077.
                  </p>
                )}

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
