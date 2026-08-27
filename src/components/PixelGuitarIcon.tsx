import React from 'react';

interface PixelGuitarIconProps {
  className?: string;
  size?: number;
}

export const PixelGuitarIcon: React.FC<PixelGuitarIconProps> = ({ 
  className = "w-6 h-6", 
  size = 24 
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} inline-block select-none`}
      style={{ imageRendering: 'pixelated', shapeRendering: 'crispEdges' }}
    >
      {/* Headstock & Tuning Pegs */}
      <rect x="18" y="2" width="2" height="2" fill="#38BDF8" />
      <rect x="21" y="3" width="1" height="1" fill="#F59E0B" />
      <rect x="19" y="1" width="1" height="1" fill="#F59E0B" />
      <rect x="17" y="3" width="2" height="2" fill="#0284C7" />
      <rect x="16" y="2" width="1" height="1" fill="#F59E0B" />

      {/* Neck / Fretboard */}
      <rect x="15" y="5" width="2" height="2" fill="#E2E8F0" />
      <rect x="13" y="7" width="2" height="2" fill="#94A3B8" />
      <rect x="11" y="9" width="2" height="2" fill="#E2E8F0" />
      <rect x="9" y="11" width="2" height="2" fill="#94A3B8" />

      {/* Frets / Strings details */}
      <rect x="14" y="6" width="1" height="1" fill="#38BDF8" />
      <rect x="12" y="8" width="1" height="1" fill="#38BDF8" />
      <rect x="10" y="10" width="1" height="1" fill="#38BDF8" />

      {/* Guitar Upper Body Bout */}
      <rect x="7" y="11" width="3" height="2" fill="#0284C7" />
      <rect x="9" y="13" width="2" height="2" fill="#0369A1" />
      <rect x="5" y="12" width="3" height="3" fill="#38BDF8" />
      <rect x="4" y="13" width="2" height="4" fill="#0284C7" />

      {/* Waist & Soundhole/Pickup */}
      <rect x="6" y="14" width="3" height="3" fill="#0F172A" />
      <rect x="7" y="15" width="2" height="2" fill="#0284C7" />
      <rect x="8" y="15" width="1" height="1" fill="#F59E0B" />

      {/* Guitar Lower Body */}
      <rect x="3" y="15" width="4" height="4" fill="#38BDF8" />
      <rect x="2" y="17" width="3" height="3" fill="#0284C7" />
      <rect x="4" y="18" width="5" height="3" fill="#0369A1" />
      <rect x="6" y="19" width="3" height="2" fill="#075985" />
      <rect x="5" y="17" width="2" height="2" fill="#38BDF8" />

      {/* Bridge */}
      <rect x="5" y="18" width="2" height="1" fill="#F8FAFC" />
      <rect x="6" y="17" width="1" height="2" fill="#F59E0B" />

      {/* Highlights */}
      <rect x="3" y="16" width="1" height="1" fill="#BAE6FD" />
      <rect x="6" y="12" width="1" height="1" fill="#BAE6FD" />
      <rect x="18" y="2" width="1" height="1" fill="#BAE6FD" />
    </svg>
  );
};
