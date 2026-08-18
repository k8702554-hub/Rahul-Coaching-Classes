import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, Sparkles, BookOpen, GraduationCap, Award, HelpCircle, MapPin, Download } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/coachingData';

interface NavbarProps {
  onOpenEnrollModal: (preferredClass?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnrollModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Courses', href: '#courses', icon: BookOpen },
    { name: 'Why RCC', href: '#why-rcc', icon: Sparkles },
    { name: 'About Rahul Sir', href: '#about-faculty', icon: GraduationCap },
    { name: 'Chemistry Topics', href: '#chemistry-topics', icon: Sparkles },
    { name: 'Results & Toppers', href: '#results', icon: Award },
    { name: 'Study Material', href: '#study-material', icon: Download },
    { name: 'FAQs', href: '#faqs', icon: HelpCircle },
    { name: 'Contact & Location', href: '#contact', icon: MapPin },
  ];

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${encodeURIComponent(INSTITUTE_INFO.defaultWhatsAppMessage)}`;
    window.open(url, '_blank');
  };

  return (
    <>
      {/* Top Notification / Hotline Strip */}
      <div id="top-announcement-bar" className="bg-[#0B3D91] text-white text-xs py-2 px-4 border-b border-blue-800/50">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-block w-2 h-2 rounded-full bg-[#22C55E] animate-ping" />
            <span className="bg-[#FFC107] text-[#0B3D91] px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
              Admissions Open 2025-26
            </span>
            <span className="hidden sm:inline text-slate-200">
              New Batches Starting for Class 11th & 12th CBSE / ICSE
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <a
              id="topbar-phone-link"
              href={`tel:${INSTITUTE_INFO.phone}`}
              className="flex items-center gap-1.5 hover:text-[#FFC107] transition-colors font-semibold"
            >
              <Phone className="w-3.5 h-3.5 text-[#00C2A8]" />
              <span>{INSTITUTE_INFO.displayPhone}</span>
            </a>
            <span className="text-slate-400 hidden md:inline">|</span>
            <span className="hidden md:inline text-slate-300">
              📍 Sanjay Place & Khandari, Agra
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        id="main-header"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md shadow-lg shadow-blue-950/5 border-b border-slate-200/80 py-2.5'
            : 'bg-white/80 backdrop-blur-sm border-b border-slate-200/50 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo & Brand Identity */}
          <a id="brand-logo-link" href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0B3D91] to-[#00C2A8] p-0.5 shadow-md shadow-blue-900/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#0B3D91] rounded-[10px] flex items-center justify-center text-white">
                <span className="font-extrabold text-xl tracking-wider text-[#FFC107] font-heading">R</span>
                <span className="text-white font-bold text-xs -ml-0.5">🧪</span>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-black leading-tight tracking-tight text-[#0B3D91] font-heading uppercase">
                  Rahul <span className="text-[#00C2A8]">Coaching</span>
                </span>
              </div>
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-[#0B3D91]/80 uppercase">
                Pioneer in Quality Education
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav" className="hidden xl:flex items-center gap-6 text-sm font-semibold text-slate-700">
            {navLinks.slice(0, 6).map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#0B3D91] hover:underline underline-offset-8 decoration-[#00C2A8] decoration-2 transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            {/* WhatsApp Quick CTA */}
            <button
              id="nav-whatsapp-btn"
              onClick={handleWhatsAppClick}
              className="hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors shadow-sm"
              title="Chat directly on WhatsApp"
            >
              <MessageCircle className="w-4 h-4 text-[#22C55E]" />
              <span>WhatsApp</span>
            </button>

            {/* Enroll Now Button */}
            <button
              id="nav-enroll-btn"
              onClick={() => onOpenEnrollModal()}
              className="btn-primary-gradient text-white px-5 sm:px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm shadow-md shadow-blue-900/20 flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#FFC107]" />
              <span>Enroll Now</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 hover:text-[#0B3D91] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-drawer"
            className="xl:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top duration-200"
          >
            <div className="grid grid-cols-1 gap-1 mb-4">
              {navLinks.map((link) => {
                const IconComponent = link.icon;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-700 hover:bg-blue-50 hover:text-[#0B3D91] font-semibold text-sm transition-colors"
                  >
                    <IconComponent className="w-4 h-4 text-[#00C2A8]" />
                    <span>{link.name}</span>
                  </a>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <a
                id="mobile-call-hotline"
                href={`tel:${INSTITUTE_INFO.phone}`}
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-slate-100 text-[#0B3D91] rounded-xl font-bold text-sm"
              >
                <Phone className="w-4 h-4 text-[#0B3D91]" />
                <span>Call Hotline: {INSTITUTE_INFO.displayPhone}</span>
              </a>
              <button
                id="mobile-whatsapp-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleWhatsAppClick();
                }}
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#22C55E] text-white rounded-xl font-bold text-sm shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat with Rahul Sir on WhatsApp</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
