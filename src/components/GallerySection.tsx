import React, { useState } from 'react';
import { Camera, Sparkles, Eye, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/coachingData';

export const GallerySection: React.FC = () => {
  const [activePhoto, setActivePhoto] = useState<typeof GALLERY_ITEMS[0] | null>(null);

  return (
    <section id="gallery" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 border border-blue-200 text-[#0B3D91] rounded-full text-xs font-extrabold uppercase tracking-wider mb-4">
            <Camera className="w-3.5 h-3.5 text-[#00C2A8]" />
            <span>Campus Life &amp; Classrooms</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B3D91] font-heading tracking-tight mb-4">
            Inside <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B3D91] to-[#00C2A8]">Rahul Coaching Classes</span>
          </h2>

          <p className="text-slate-600 text-base">
            Take a look at our focused learning environment, active doubt-solving clinics, and annual topper celebrations in Agra.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={() => setActivePhoto(item)}
              className="group relative h-72 rounded-2xl overflow-hidden shadow-md cursor-pointer border border-slate-200"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Text Info */}
              <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col text-left">
                <span className="text-[10px] font-extrabold text-[#FFC107] uppercase tracking-widest mb-1">
                  {item.category}
                </span>
                <h4 className="text-base font-bold text-white font-heading leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                  {item.desc}
                </p>
              </div>

              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Eye className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activePhoto && (
          <div
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setActivePhoto(null)}
          >
            <div
              className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-150"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActivePhoto(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-80 sm:h-96 w-full overflow-hidden bg-slate-900">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 text-left">
                <span className="text-xs font-bold text-[#00C2A8] uppercase tracking-wider">
                  {activePhoto.category}
                </span>
                <h3 className="text-2xl font-black text-[#0B3D91] font-heading mt-1 mb-2">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-slate-600">
                  {activePhoto.desc}
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
