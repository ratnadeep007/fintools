
import React from 'react';

const CarIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-8 w-8 text-slate-400 group-hover:text-white transition-colors"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17 16l4-4m0 0l-4-4m4 4H3m14 8a2 2 0 11-4 0 2 2 0 014 0zM8 20a2 2 0 11-4 0 2 2 0 014 0zM12 4v12"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 12h8"
    />
     <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M5 20h14"
    />
  </svg>
);

export default CarIcon;
