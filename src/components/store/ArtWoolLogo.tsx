import React from 'react';

interface ArtWoolLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  lightMode?: boolean;
}

export const ArtWoolLogo: React.FC<ArtWoolLogoProps> = ({
  className = '',
  size = 'md',
  showTagline = false,
  lightMode = false
}) => {
  // Height & scale mappings
  const iconSizes = {
    sm: 'h-6 sm:h-7',
    md: 'h-8 sm:h-10',
    lg: 'h-10 sm:h-12',
    xl: 'h-14 sm:h-16'
  };

  const textSizes = {
    sm: 'text-xs sm:text-sm',
    md: 'text-sm sm:text-lg',
    lg: 'text-lg sm:text-2xl',
    xl: 'text-2xl sm:text-3xl'
  };

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3.5 ${className}`}>
      {/* Eight-Pointed Ornamental Rosette Medallion SVG */}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size]} w-auto shrink-0 transition-transform group-hover:scale-105 duration-300`}
      >
        {/* Outer 8 Floral Petals (Heart Motifs) */}
        <g transform="translate(50,50)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <g key={i} transform={`rotate(${angle})`}>
              {/* Outer Navy Leaf/Petal Border */}
              <path
                d="M 0,-48 C 12,-38 14,-22 0,-15 C -14,-22 -12,-38 0,-48 Z"
                fill="#1b4f80"
                stroke="#153e66"
                strokeWidth="1"
              />
              {/* Inner Burgundy Heart Accent */}
              <path
                d="M 0,-42 C 8,-34 9,-24 0,-18 C -9,-24 -8,-34 0,-42 Z"
                fill="#b91c1c"
              />
              {/* Inner White Core Detail */}
              <circle cx="0" cy="-30" r="2.5" fill="#ffffff" />
            </g>
          ))}

          {/* Secondary Interstitial Ornaments (Diagonals) */}
          {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((angle, i) => (
            <g key={i} transform={`rotate(${angle})`}>
              <circle cx="0" cy="-32" r="3" fill="#1b4f80" />
              <circle cx="0" cy="-32" r="1.2" fill="#ffffff" />
            </g>
          ))}

          {/* Central Star Geometry */}
          <path
            d="M 0,-20 L 5,-5 L 20,0 L 5,5 L 0,20 L -5,5 L -20,0 L -5,-5 Z"
            fill="#b91c1c"
            stroke="#ffffff"
            strokeWidth="1.5"
          />
          <path
            d="M 0,-12 L 3,-3 L 12,0 L 3,3 L 0,12 L -3,3 L -12,0 L -3,-3 Z"
            fill="#1b4f80"
          />
          <circle cx="0" cy="0" r="4" fill="#ffffff" />
          <circle cx="0" cy="0" r="2" fill="#b91c1c" />
        </g>
      </svg>

      {/* Brand Text */}
      <div className="flex flex-col justify-center min-w-0">
        <span
          className={`font-sans font-black tracking-wider uppercase leading-none ${textSizes[size]} ${
            lightMode ? 'text-white' : 'text-[#1b4f80]'
          }`}
          style={{ letterSpacing: '0.04em' }}
        >
          ART WOOL CARPET
        </span>
        {showTagline && (
          <span
            className={`text-[9px] sm:text-[11px] font-semibold tracking-widest uppercase mt-0.5 ${
              lightMode ? 'text-stone-300' : 'text-stone-500'
            }`}
          >
            Luxury Handcrafted Carpets
          </span>
        )}
      </div>
    </div>
  );
};
