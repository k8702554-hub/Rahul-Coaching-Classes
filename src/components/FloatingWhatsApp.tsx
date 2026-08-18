import React, { useState } from 'react';
import { MessageCircle, Phone, X, Sparkles, Send } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/coachingData';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const handleQuickSend = (text: string) => {
    const url = `https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setIsOpen(false);
  };

  const handleCustomSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = customMsg.trim() || INSTITUTE_INFO.defaultWhatsAppMessage;
    handleQuickSend(text);
  };

  return (
    <div id="floating-action-container" className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      
      {/* Quick Chat Popup Box */}
      {isOpen && (
        <div
          id="floating-whatsapp-popup"
          className="bg-white rounded-3xl p-5 shadow-2xl border border-slate-200 w-80 sm:w-96 text-left animate-in slide-in-from-bottom-5 duration-200"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#22C55E] text-white flex items-center justify-center font-bold text-lg shadow-sm">
                👨‍🏫
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-900 font-heading">
                  Rahul Sir (Chemistry)
                </span>
                <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Online • Replies Quickly
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 flex items-center justify-center font-bold"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-600 mb-3">
            👋 Welcome to Rahul Coaching Classes! How can we help your Chemistry preparation today?
          </p>

          {/* Quick Prompts */}
          <div className="space-y-1.5 mb-3">
            <button
              onClick={() => handleQuickSend('Hello Rahul Sir, I want Class 11 Chemistry batch details and demo class.')}
              className="w-full text-left text-xs bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 p-2.5 rounded-xl border border-slate-200 transition-colors font-medium"
            >
              📌 Inquire about Class 11th Batch
            </button>

            <button
              onClick={() => handleQuickSend('Hello Rahul Sir, I want Class 12th Board Special 95%+ Target batch details.')}
              className="w-full text-left text-xs bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 p-2.5 rounded-xl border border-slate-200 transition-colors font-medium"
            >
              🎯 Inquire about Class 12th Board Batch
            </button>

            <button
              onClick={() => handleQuickSend('Hello Rahul Sir, please send me Free Study Material & Formula Sheets.')}
              className="w-full text-left text-xs bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 p-2.5 rounded-xl border border-slate-200 transition-colors font-medium"
            >
              📚 Get Free Study Notes &amp; Formula PDF
            </button>
          </div>

          {/* Custom Message Input */}
          <form onSubmit={handleCustomSend} className="relative">
            <input
              type="text"
              placeholder="Type your query..."
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              className="w-full pl-3 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-[#22C55E]"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 bg-[#22C55E] text-white rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Buttons Group */}
      <div className="flex items-center gap-2">
        {/* Quick Call Button */}
        <a
          id="floating-call-btn"
          href={`tel:${INSTITUTE_INFO.phone}`}
          className="w-12 h-12 rounded-full bg-[#0B3D91] hover:bg-blue-900 text-white shadow-xl flex items-center justify-center transition-transform hover:scale-110 border-2 border-white"
          title={`Call ${INSTITUTE_INFO.displayPhone}`}
        >
          <Phone className="w-5 h-5 text-[#FFC107]" />
        </a>

        {/* WhatsApp Main Button */}
        <button
          id="floating-whatsapp-btn"
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-[#22C55E] hover:bg-[#1eb054] text-white shadow-2xl shadow-green-700/40 flex items-center justify-center transition-all hover:scale-110 border-2 border-white cursor-pointer relative"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 fill-white" />
          
          {/* Notification Ping Badge */}
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FFC107] rounded-full border-2 border-white flex items-center justify-center text-[9px] font-black text-[#0B3D91]">
            1
          </span>
        </button>
      </div>

    </div>
  );
};
