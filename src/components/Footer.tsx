import React from 'react';
import { Phone, MessageCircle, Mail, MapPin, Sparkles, Heart, ArrowUp, ExternalLink } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/coachingData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#0B3D91] text-white pt-16 pb-12 relative overflow-hidden border-t-4 border-[#00C2A8]">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-700/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-blue-800/80">
          
          {/* Col 1: Brand & Legacy (4 cols) */}
          <div className="lg:col-span-4 flex flex-col text-left">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white to-blue-100 p-0.5 shadow-md">
                <div className="w-full h-full bg-[#0B3D91] rounded-[10px] flex items-center justify-center text-white">
                  <span className="font-extrabold text-2xl tracking-wider text-[#FFC107] font-heading">R</span>
                  <span className="text-white font-bold text-xs -ml-0.5">🧪</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black leading-tight tracking-tight text-white font-heading uppercase">
                  Rahul <span className="text-[#00C2A8]">Coaching</span>
                </span>
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#FFC107] uppercase">
                  Pioneer in Quality Education
                </span>
              </div>
            </div>

            <p className="text-blue-100 text-xs sm:text-sm leading-relaxed mb-6">
              Agra&apos;s most trusted coaching institution for Class 11 and 12 CBSE &amp; ICSE Chemistry. Mentored directly by <strong>Rahul Sir – The Legend of Chemistry</strong> for over 15 years.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5">
              <a
                href={`https://wa.me/${INSTITUTE_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-xl bg-[#22C55E] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-md"
              >
                <MessageCircle className="w-5 h-5" />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-bold text-xs transition-colors"
              >
                FB
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-bold text-xs transition-colors"
              >
                IG
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-bold text-xs transition-colors"
              >
                YT
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 flex flex-col text-left">
            <h4 className="text-sm font-extrabold text-[#FFC107] uppercase tracking-wider mb-4 font-heading">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-blue-100 font-medium">
              <li>
                <a href="#courses" className="hover:text-white hover:underline transition-colors">
                  Courses &amp; Batches
                </a>
              </li>
              <li>
                <a href="#why-rcc" className="hover:text-white hover:underline transition-colors">
                  Why RCC Agra?
                </a>
              </li>
              <li>
                <a href="#about-faculty" className="hover:text-white hover:underline transition-colors">
                  Meet Rahul Sir
                </a>
              </li>
              <li>
                <a href="#chemistry-topics" className="hover:text-white hover:underline transition-colors">
                  Chemistry Topics
                </a>
              </li>
              <li>
                <a href="#results" className="hover:text-white hover:underline transition-colors">
                  Board Results &amp; Toppers
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white hover:underline transition-colors">
                  Student Reviews
                </a>
              </li>
              <li>
                <a href="#study-material" className="hover:text-white hover:underline transition-colors">
                  Free Study Material
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-white hover:underline transition-colors">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Academic Programs (3 cols) */}
          <div className="lg:col-span-3 flex flex-col text-left">
            <h4 className="text-sm font-extrabold text-[#FFC107] uppercase tracking-wider mb-4 font-heading">
              Academic Programs
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-blue-100 font-medium">
              <li>
                <a href="#courses" className="hover:text-white transition-colors">
                  • Class 11 Comprehensive Chemistry
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-white transition-colors">
                  • Class 12 Board Special 95%+ Target
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-white transition-colors">
                  • CBSE &amp; ICSE Numerical Problem Camps
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-white transition-colors">
                  • Organic Reaction Mechanisms Masterclass
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-white transition-colors">
                  • Pre-Board Mock Test Series
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-white transition-colors">
                  • Daily 1-on-1 Doubt Clinics
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Location (3 cols) */}
          <div className="lg:col-span-3 flex flex-col text-left">
            <h4 className="text-sm font-extrabold text-[#FFC107] uppercase tracking-wider mb-4 font-heading">
              Contact &amp; Location
            </h4>
            
            <div className="space-y-3 text-xs sm:text-sm text-blue-100">
              <a
                href={`tel:${INSTITUTE_INFO.phone}`}
                className="flex items-center gap-2 text-white font-bold hover:text-[#FFC107] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#00C2A8]" />
                <span>Phone: {INSTITUTE_INFO.displayPhone}</span>
              </a>

              <a
                href={`https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${encodeURIComponent(INSTITUTE_INFO.defaultWhatsAppMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white font-bold hover:text-[#22C55E] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#22C55E]" />
                <span>WhatsApp: {INSTITUTE_INFO.phone}</span>
              </a>

              <div className="flex items-start gap-2 text-blue-200 text-xs mt-2">
                <MapPin className="w-4 h-4 text-[#FFC107] shrink-0 mt-0.5" />
                <span>{INSTITUTE_INFO.address}</span>
              </div>

              <div className="pt-2">
                <a
                  href="#location"
                  className="inline-flex items-center gap-1.5 text-xs text-[#00C2A8] font-bold hover:underline"
                >
                  <span>View on Google Map</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-200">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} <strong>Rahul Coaching Classes</strong>, Agra. All Rights Reserved. &bull; Pioneer in Quality Education.
          </p>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-white hover:text-[#FFC107] transition-colors font-bold cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
