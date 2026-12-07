import React from 'react';

interface SITSLogoProps {
  size?: number;
  className?: string;
}

/**
 * Custom vector emblem faithful to the SITS geometric mark in the CBL (Article I, Sec. 3).
 */
export const SITSLogo: React.FC<SITSLogoProps> = ({ size = 40, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Society of Information Technology Students (SITS) Logo"
      className={className}
    >
      <defs>
        <linearGradient id="sitsBlueGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3478E8" />
          <stop offset="100%" stopColor="#1749B5" />
        </linearGradient>
        <linearGradient id="sitsSilverGrad" x1="16" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
      </defs>

      <rect width="64" height="64" rx="16" fill="#EAF3FF" />

      <g transform="translate(32 32) rotate(-45) translate(-22 -22)">
        {/* Top row geometric S + I */}
        <rect x="3" y="4" width="16" height="6" rx="3" fill="url(#sitsBlueGrad)" />
        <rect x="3" y="12" width="16" height="6" rx="3" fill="url(#sitsSilverGrad)" />
        <rect x="25" y="4" width="16" height="6" rx="3" fill="url(#sitsSilverGrad)" />
        <rect x="25" y="12" width="6" height="14" rx="3" fill="url(#sitsBlueGrad)" />

        {/* Bottom row geometric T + S */}
        <rect x="3" y="24" width="16" height="6" rx="3" fill="url(#sitsBlueGrad)" />
        <rect x="8" y="24" width="6" height="16" rx="3" fill="url(#sitsBlueGrad)" />
        <rect x="25" y="24" width="16" height="6" rx="3" fill="url(#sitsBlueGrad)" />
        <rect x="25" y="34" width="16" height="6" rx="3" fill="url(#sitsSilverGrad)" />
        <rect x="35" y="24" width="6" height="16" rx="3" fill="url(#sitsBlueGrad)" />
      </g>
    </svg>
  );
};
