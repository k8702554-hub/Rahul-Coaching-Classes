import React from 'react';

export type CartoonAvatarType =
  | 'girl-glasses-chem'
  | 'boy-topper-medal'
  | 'girl-star-student'
  | 'boy-lab-coat'
  | 'parent-gentleman'
  | 'student-winner';

interface CartoonAvatarProps {
  type: CartoonAvatarType | string;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const CartoonAvatar: React.FC<CartoonAvatarProps> = ({
  type,
  className = '',
  size = 'md',
}) => {
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-14 h-14',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20',
  }[size];

  // Render high quality animated SVG cartoon avatars
  const renderCartoon = () => {
    switch (type) {
      case 'girl-glasses-chem':
        return (
          <div className="relative w-full h-full rounded-full bg-gradient-to-tr from-pink-400 to-rose-200 p-1 flex items-center justify-center shadow-inner overflow-hidden group-hover:scale-105 transition-transform">
            {/* Animated Background Sparkle */}
            <div className="absolute top-1 right-2 text-xs animate-bounce select-none">✨</div>
            {/* Cartoon Girl Head */}
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Hair Back */}
              <circle cx="50" cy="50" r="38" fill="#5A2E17" />
              {/* Face */}
              <ellipse cx="50" cy="54" rx="28" ry="26" fill="#FFDFC4" />
              {/* Hair Front Bangs */}
              <path d="M 24 45 Q 50 25 76 45 Q 65 30 50 30 Q 35 30 24 45 Z" fill="#5A2E17" />
              <path d="M 22 45 Q 28 65 24 75 Q 18 60 22 45 Z" fill="#5A2E17" />
              <path d="M 78 45 Q 72 65 76 75 Q 82 60 78 45 Z" fill="#5A2E17" />
              {/* Glasses */}
              <rect x="27" y="44" width="18" height="15" rx="4" fill="none" stroke="#0B3D91" strokeWidth="3" />
              <rect x="55" y="44" width="18" height="15" rx="4" fill="none" stroke="#0B3D91" strokeWidth="3" />
              <line x1="45" y1="51" x2="55" y2="51" stroke="#0B3D91" strokeWidth="3" />
              {/* Eyes */}
              <circle cx="36" cy="51" r="3.5" fill="#1E293B" />
              <circle cx="64" cy="51" r="3.5" fill="#1E293B" />
              <circle cx="37.5" cy="49.5" r="1" fill="#FFFFFF" />
              <circle cx="65.5" cy="49.5" r="1" fill="#FFFFFF" />
              {/* Cheeks */}
              <ellipse cx="28" cy="60" rx="4" ry="2.5" fill="#FF8A80" opacity="0.6" />
              <ellipse cx="72" cy="60" rx="4" ry="2.5" fill="#FF8A80" opacity="0.6" />
              {/* Smile */}
              <path d="M 43 65 Q 50 72 57 65" fill="none" stroke="#D32F2F" strokeWidth="2.5" strokeLinecap="round" />
              {/* Lab Flask in corner */}
              <circle cx="80" cy="80" r="14" fill="#00C2A8" opacity="0.9" />
              <text x="74" y="86" fontSize="12" fill="#FFFFFF">🧪</text>
            </svg>
          </div>
        );

      case 'boy-topper-medal':
        return (
          <div className="relative w-full h-full rounded-full bg-gradient-to-tr from-amber-300 to-yellow-100 p-1 flex items-center justify-center shadow-inner overflow-hidden group-hover:scale-105 transition-transform">
            <div className="absolute top-0 right-1 text-xs animate-pulse select-none">👑</div>
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Hair */}
              <path d="M 25 45 Q 50 15 75 45 Q 80 30 65 20 Q 40 18 25 45 Z" fill="#2D3748" />
              {/* Face */}
              <ellipse cx="50" cy="56" rx="28" ry="27" fill="#FDE2CD" />
              {/* Hair Sideburns */}
              <path d="M 23 45 Q 28 60 25 65 Z" fill="#2D3748" />
              <path d="M 77 45 Q 72 60 75 65 Z" fill="#2D3748" />
              {/* Eyebrows */}
              <path d="M 32 44 Q 40 40 45 44" fill="none" stroke="#2D3748" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M 55 44 Q 60 40 68 44" fill="none" stroke="#2D3748" strokeWidth="2.5" strokeLinecap="round" />
              {/* Eyes */}
              <circle cx="38" cy="50" r="4" fill="#0B3D91" />
              <circle cx="62" cy="50" r="4" fill="#0B3D91" />
              <circle cx="39.5" cy="48.5" r="1.2" fill="#FFFFFF" />
              <circle cx="63.5" cy="48.5" r="1.2" fill="#FFFFFF" />
              {/* Happy Smile with Teeth */}
              <path d="M 40 64 Q 50 75 60 64 Z" fill="#D32F2F" />
              <path d="M 43 64 Q 50 67 57 64 Z" fill="#FFFFFF" />
              {/* Gold Medal Badge */}
              <circle cx="78" cy="78" r="14" fill="#FFC107" stroke="#FFA000" strokeWidth="2" />
              <text x="71" y="84" fontSize="12" fontWeight="bold" fill="#78350F">99</text>
            </svg>
          </div>
        );

      case 'girl-star-student':
        return (
          <div className="relative w-full h-full rounded-full bg-gradient-to-tr from-teal-300 to-emerald-100 p-1 flex items-center justify-center shadow-inner overflow-hidden group-hover:scale-105 transition-transform">
            <div className="absolute top-1 left-2 text-xs animate-spin select-none">⭐</div>
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Hair Bob */}
              <circle cx="50" cy="50" r="38" fill="#1E293B" />
              {/* Face */}
              <ellipse cx="50" cy="55" rx="27" ry="26" fill="#FCE5CD" />
              {/* Cute Haircut */}
              <path d="M 22 45 Q 50 28 78 45 Q 82 70 78 80 Q 50 82 22 80 Z" fill="#1E293B" />
              <ellipse cx="50" cy="56" rx="25" ry="24" fill="#FCE5CD" />
              {/* Eyes with Long Lashes */}
              <path d="M 33 50 Q 40 44 47 50" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
              <path d="M 53 50 Q 60 44 67 50" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
              {/* Lashes */}
              <line x1="47" y1="48" x2="50" y2="45" stroke="#1E293B" strokeWidth="1.5" />
              <line x1="33" y1="48" x2="30" y2="45" stroke="#1E293B" strokeWidth="1.5" />
              {/* Blushing cheeks */}
              <circle cx="32" cy="62" r="4" fill="#FF8A80" opacity="0.7" />
              <circle cx="68" cy="62" r="4" fill="#FF8A80" opacity="0.7" />
              {/* Big Joyful Smile */}
              <path d="M 42 63 Q 50 72 58 63" fill="none" stroke="#C2185B" strokeWidth="2.5" strokeLinecap="round" />
              {/* Star Badge */}
              <circle cx="80" cy="80" r="13" fill="#00C2A8" />
              <text x="73" y="86" fontSize="13" fill="#FFFFFF">★</text>
            </svg>
          </div>
        );

      case 'boy-lab-coat':
        return (
          <div className="relative w-full h-full rounded-full bg-gradient-to-tr from-blue-300 to-indigo-100 p-1 flex items-center justify-center shadow-inner overflow-hidden group-hover:scale-105 transition-transform">
            <div className="absolute top-1 right-2 text-xs animate-bounce select-none">⚛️</div>
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Hair Curly */}
              <circle cx="38" cy="30" r="14" fill="#422006" />
              <circle cx="50" cy="24" r="14" fill="#422006" />
              <circle cx="62" cy="30" r="14" fill="#422006" />
              {/* Face */}
              <ellipse cx="50" cy="54" rx="27" ry="26" fill="#F5D0B5" />
              {/* Glasses Round Trendy */}
              <circle cx="38" cy="49" r="11" fill="none" stroke="#D97706" strokeWidth="2.5" />
              <circle cx="62" cy="49" r="11" fill="none" stroke="#D97706" strokeWidth="2.5" />
              <line x1="49" y1="49" x2="51" y2="49" stroke="#D97706" strokeWidth="2.5" />
              {/* Eyes */}
              <circle cx="38" cy="49" r="3.5" fill="#1E293B" />
              <circle cx="62" cy="49" r="3.5" fill="#1E293B" />
              <circle cx="39" cy="47.5" r="1" fill="#FFFFFF" />
              <circle cx="63" cy="47.5" r="1" fill="#FFFFFF" />
              {/* Smile */}
              <path d="M 43 65 Q 50 72 57 65" fill="none" stroke="#B91C1C" strokeWidth="2.5" strokeLinecap="round" />
              {/* White Lab Coat Collar */}
              <path d="M 30 82 L 50 68 L 70 82 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
              <path d="M 46 72 L 50 85 L 54 72" fill="#0B3D91" />
              {/* Atom Pin */}
              <circle cx="80" cy="80" r="13" fill="#0B3D91" />
              <text x="73" y="86" fontSize="13" fill="#FFC107">⚗️</text>
            </svg>
          </div>
        );

      case 'parent-gentleman':
        return (
          <div className="relative w-full h-full rounded-full bg-gradient-to-tr from-slate-300 to-blue-100 p-1 flex items-center justify-center shadow-inner overflow-hidden group-hover:scale-105 transition-transform">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Hair */}
              <path d="M 26 40 Q 50 18 74 40 Q 78 28 65 22 Q 40 20 26 40 Z" fill="#475569" />
              {/* Face */}
              <ellipse cx="50" cy="54" rx="27" ry="26" fill="#FCE5CD" />
              {/* Eyebrows */}
              <path d="M 33 43 Q 40 39 46 43" fill="none" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
              <path d="M 54 43 Q 60 39 67 43" fill="none" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
              {/* Eyes */}
              <circle cx="39" cy="49" r="3" fill="#1E293B" />
              <circle cx="61" cy="49" r="3" fill="#1E293B" />
              {/* Mustache */}
              <path d="M 40 61 Q 50 58 60 61 Q 55 65 50 63 Q 45 65 40 61 Z" fill="#334155" />
              {/* Warm Smile */}
              <path d="M 44 67 Q 50 71 56 67" fill="none" stroke="#991B1B" strokeWidth="2" strokeLinecap="round" />
              {/* Suit & Tie */}
              <path d="M 28 85 L 50 72 L 72 85 Z" fill="#0B3D91" />
              <polygon points="50,72 47,85 53,85" fill="#FFC107" />
            </svg>
          </div>
        );

      case 'student-winner':
      default:
        return (
          <div className="relative w-full h-full rounded-full bg-gradient-to-tr from-indigo-300 to-purple-100 p-1 flex items-center justify-center shadow-inner overflow-hidden group-hover:scale-105 transition-transform">
            <div className="absolute top-1 right-1 text-xs animate-bounce select-none">🏆</div>
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Cap / Hair */}
              <polygon points="50,15 80,30 50,45 20,30" fill="#0B3D91" />
              <rect x="36" y="32" width="28" height="10" rx="2" fill="#041d4a" />
              <line x1="80" y1="30" x2="82" y2="48" stroke="#FFC107" strokeWidth="2" />
              <circle cx="82" cy="48" r="3" fill="#FFC107" />
              {/* Face */}
              <ellipse cx="50" cy="58" rx="26" ry="25" fill="#FFE0BD" />
              {/* Eyes */}
              <circle cx="39" cy="55" r="3.5" fill="#1E293B" />
              <circle cx="61" cy="55" r="3.5" fill="#1E293B" />
              <circle cx="40" cy="53.5" r="1" fill="#FFFFFF" />
              <circle cx="62" cy="53.5" r="1" fill="#FFFFFF" />
              {/* Cheeks */}
              <circle cx="31" cy="62" r="3.5" fill="#FF8A80" opacity="0.6" />
              <circle cx="69" cy="62" r="3.5" fill="#FF8A80" opacity="0.6" />
              {/* Big Smile */}
              <path d="M 41 66 Q 50 76 59 66 Z" fill="#D32F2F" />
              <path d="M 44 66 Q 50 69 56 66 Z" fill="#FFFFFF" />
              {/* Ribbon */}
              <circle cx="80" cy="80" r="13" fill="#22C55E" />
              <text x="73" y="86" fontSize="13" fill="#FFFFFF">✓</text>
            </svg>
          </div>
        );
    }
  };

  return (
    <div className={`relative shrink-0 flex items-center justify-center ${sizeClasses} ${className}`}>
      {renderCartoon()}
    </div>
  );
};
