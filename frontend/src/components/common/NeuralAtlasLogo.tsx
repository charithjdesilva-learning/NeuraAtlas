import React from 'react';

export const NeuralAtlasLogo: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <rect width="64" height="64" rx="14" fill="#14171F" />
    <rect x="1.5" y="1.5" width="61" height="61" rx="12.5" stroke="#EAE6DF" strokeOpacity="0.16" strokeWidth="1.5" />
    <circle cx="32" cy="32" r="21" stroke="#EAE6DF" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="3 3" />
    <path d="M16 42 L29 22 L47 26 L36 46 Z" stroke="#D9534F" strokeWidth="2.3" strokeLinejoin="round" />
    <path d="M29 22 L36 46" stroke="#EAE6DF" strokeOpacity="0.55" strokeWidth="1.35" />
    <polygon points="32,9 34.5,16 32,14.5 29.5,16" fill="#D9534F" />
    <circle cx="16" cy="42" r="3.8" fill="#14171F" stroke="#EAE6DF" strokeWidth="2" />
    <circle cx="29" cy="22" r="4.5" fill="#D9534F" stroke="#EAE6DF" strokeWidth="1.7" />
    <circle cx="47" cy="26" r="3.8" fill="#14171F" stroke="#EAE6DF" strokeWidth="2" />
    <circle cx="36" cy="46" r="3.6" fill="#E8C58E" stroke="#14171F" strokeWidth="1.3" />
  </svg>
);
