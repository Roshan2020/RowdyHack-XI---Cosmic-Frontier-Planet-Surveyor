
import React from 'react';

export const PlanetIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Z" />
    <path d="M12 12c-4.97 0-9 2.239-9 5" />
    <path d="M21 17c0-2.761-4.03-5-9-5s-9 2.239-9 5" />
    <path d="M12.5 13a6 6 0 0 0-7 0" />
  </svg>
);
