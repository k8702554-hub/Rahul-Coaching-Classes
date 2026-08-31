import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, MapPin, Send, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/coachingData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    classLevel: 'Class 12th',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Format WhatsApp redirect or message trigger
    const messageText = `*New Admission Inquiry from Website*
Name: ${formData.name}
Phone: ${formData.phone}
Class: ${formData.classLevel}
Message: ${formData.message || 'I would like to inquire about coaching batches.'}`;

    const whatsappUrl = `https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${encodeURIComponent(messageText)}`;
    
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      window.open(whatsappUrl, '_blank');
    }, 400);
  };

  return (
    <section id="contact" className="py-20 bg-white relative overflow-hidden">
      {/* Glow Orbs */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-50 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-teal-50 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 border border-blue-200 text-[#0B3D91] rounded-full text-xs font-extrabold uppercase tracking-wider mb-4">
            <Phone className="w-3.5 h-3.5 text-[#00C2A8]" />
            <span>Get in Touch</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B3D91] font-heading tracking-tight mb-4">
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B3D91] to-[#00C2A8]">Rahul Coaching Classes</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Have queries regarding Class 9, 11 or 12 batches, subjects, timings, or demo lectures? Connect with us via call, WhatsApp, or drop a message below.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: Contact Info Cards (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6 text-left">
            
            {/* Phone Card */}
            <a
              id="contact-phone-card"
              href={`tel:${INSTITUTE_INFO.phone}`}
              className="group p-6 bg-[#F8FAFC] hover:bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-xl transition-all duration-300 flex items-start gap-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#0B3D91] flex items-center justify-center shrink-0 group-hover:bg-[#0B3D91] group-hover:text-white transition-all shadow-sm">
                <Phone className="w-7 h-7" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Call Hotline
                </span>
                <span className="text-xl sm:text-2xl font-black text-[#0B3D91] font-heading mt-0.5 group-hover:text-[#00C2A8] transition-colors">
                  {INSTITUTE_INFO.displayPhone}
                </span>
                <span className="text-xs text-slate-500 mt-1">
                  Direct Line to Rahul Sir &amp; Admissions Desk
                </span>
              </div>
            </a>

            {/* WhatsApp Card */}
            <a
              id="contact-whatsapp-card"
              href={`https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${encodeURIComponent(INSTITUTE_INFO.defaultWhatsAppMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-emerald-50/50 hover:bg-emerald-50 rounded-3xl border border-emerald-200 shadow-xs hover:shadow-xl transition-all duration-300 flex items-start gap-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#22C55E] text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                <MessageCircle className="w-7 h-7" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                  Official WhatsApp
                </span>
                <span className="text-xl sm:text-2xl font-black text-emerald-950 font-heading mt-0.5">
                  {INSTITUTE_INFO.displayPhone}
                </span>
                <span className="text-xs text-emerald-700 mt-1">
                  Instant syllabus PDF &amp; demo class booking
                </span>
              </div>
            </a>

            {/* Address & Timings */}
            <div className="p-6 bg-[#F8FAFC] rounded-3xl border border-slate-200/90 shadow-xs">
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="w-5 h-5 text-[#00C2A8] shrink-0 mt-0.5" />
                <div className="text-xs text-slate-600">
                  <strong className="block text-slate-900 text-sm font-bold mb-0.5">Agra Campus Location:</strong>
                  <span>{INSTITUTE_INFO.address}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-slate-200/60">
                <Clock className="w-5 h-5 text-[#0B3D91] shrink-0 mt-0.5" />
                <div className="text-xs text-slate-600">
                  <strong className="block text-slate-900 text-sm font-bold mb-0.5">Counseling Hours:</strong>
                  <span>{INSTITUTE_INFO.timings}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right: Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-[#F8FAFC] rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-lg text-left">
              
              <h3 className="text-2xl font-black text-[#0B3D91] font-heading mb-2">
                Send Us a Message
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mb-6">
                Fill in your contact details and our team will get back to you within 30 minutes.
              </p>

              {submitted ? (
                <div className="p-8 bg-emerald-50 rounded-2xl border border-emerald-200 text-center flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-[#22C55E] text-white flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-emerald-950 font-heading mb-2">
                    Thank You! Inquiry Received
                  </h4>
                  <p className="text-xs sm:text-sm text-emerald-800 mb-4 max-w-sm">
                    Rahul Sir&apos;s admissions desk has received your request and opened your WhatsApp chat.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-bold text-[#0B3D91] hover:underline"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B3D91] transition-all font-medium"
                    />
                  </div>

                  {/* Phone & Class Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="10-digit mobile number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B3D91] transition-all font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
                        Class *
                      </label>
                      <select
                        value={formData.classLevel}
                        onChange={(e) => setFormData({ ...formData, classLevel: e.target.value })}
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B3D91] font-medium"
                      >
                        <option value="Class 9th">Class 9th (Eng, Maths, Science)</option>
                        <option value="Class 11th">Class 11th (Physics, Chemistry)</option>
                        <option value="Class 12th">Class 12th (Physics, Chemistry)</option>
                        <option value="Class 11+12 Integrated">Class 11+12 Integrated</option>
                        <option value="Parent / General Inquiry">Parent / General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Tell us about your requirements, school name, or board..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B3D91] transition-all font-medium resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    id="contact-form-submit-btn"
                    disabled={isSubmitting}
                    className="w-full btn-primary-gradient text-white py-4 rounded-xl font-extrabold text-base shadow-lg shadow-blue-950/20 flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.01]"
                  >
                    <Send className="w-4 h-4 text-[#FFC107]" />
                    <span>{isSubmitting ? 'Sending Request...' : 'Submit Admission Inquiry'}</span>
                  </button>

                  <p className="text-[11px] text-slate-400 text-center">
                    🔒 We respect your privacy. No spam. Direct call from Rahul Sir&apos;s counseling team.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
