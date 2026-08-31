import React from 'react';
import { MapPin, Navigation, Clock, Phone, Sparkles, Building2 } from 'lucide-react';
import { INSTITUTE_INFO } from '../data/coachingData';

export const LocationSection: React.FC = () => {
  const handleDirections = () => {
    // Open exact Google Maps directions for Rahul's Coaching Classes Devri Road Agra
    window.open(INSTITUTE_INFO.mapsDirectionUrl, '_blank');
  };

  return (
    <section id="location" className="py-20 bg-slate-50/70 relative overflow-hidden border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 border border-blue-200 text-[#0B3D91] rounded-full text-xs font-extrabold uppercase tracking-wider mb-4">
            <MapPin className="w-3.5 h-3.5 text-[#00C2A8]" />
            <span>Center Location</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B3D91] font-heading tracking-tight mb-4">
            Visit Us <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B3D91] to-[#00C2A8]">Today</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Located at 75 Laxmi Palace Phase-1, Deori Road, Agra with quick transit access for students across the city.
          </p>
        </div>

        {/* Location & Map Grid */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left: Info Card (5 cols) */}
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between bg-gradient-to-br from-white to-blue-50/40 text-left">
              <div>
                <div className="flex items-center gap-2 text-[#00C2A8] text-xs font-black uppercase tracking-widest mb-2">
                  <Building2 className="w-4 h-4" />
                  <span>Headquarters &amp; Classroom Center</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-[#0B3D91] font-heading mb-4">
                  Rahul Coaching Classes
                </h3>

                {/* Address Box */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3 text-sm text-slate-700">
                    <MapPin className="w-5 h-5 text-[#0B3D91] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-slate-900 font-bold">Agra Center:</strong>
                      <span>{INSTITUTE_INFO.address}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-sm text-slate-700">
                    <Clock className="w-5 h-5 text-[#00C2A8] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-slate-900 font-bold">Visiting &amp; Counseling Hours:</strong>
                      <span>{INSTITUTE_INFO.timings}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-sm text-slate-700">
                    <Phone className="w-5 h-5 text-[#22C55E] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-slate-900 font-bold">Inquiry &amp; Support Hotline:</strong>
                      <a href={`tel:${INSTITUTE_INFO.phone}`} className="text-[#0B3D91] font-extrabold hover:underline">
                        {INSTITUTE_INFO.displayPhone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Get Directions Action Button */}
              <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center gap-3">
                <button
                  id="btn-get-directions"
                  onClick={handleDirections}
                  className="w-full btn-primary-gradient text-white py-3.5 px-6 rounded-xl font-bold text-sm shadow-md flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform cursor-pointer"
                >
                  <Navigation className="w-4 h-4 text-[#FFC107]" />
                  <span>Get Directions on Google Maps</span>
                </button>
              </div>

            </div>

            {/* Right: Map Embed (7 cols) */}
            <div className="lg:col-span-7 min-h-[380px] lg:min-h-[440px] relative bg-slate-100">
              <iframe
                title="Rahul's Coaching Classes Devri Road Agra Location Map"
                src="https://maps.google.com/maps?q=27.1372013,78.0204544&hl=en&z=17&output=embed"
                className="w-full h-full border-0 absolute inset-0"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              
              {/* Map floating pin badge */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-4 py-2 rounded-xl shadow-lg border border-slate-200 flex items-center gap-2 pointer-events-none">
                <span className="w-3 h-3 rounded-full bg-[#22C55E] animate-ping" />
                <span className="text-xs font-bold text-slate-800">
                  📍 75 Laxmi Palace Phase-1, Deori Road, Agra
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
