
import React from 'react';

export const DnaIcon: React.FC<{ className?: string }> = ({ className }) => (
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
    <path d="M4 14c0-2.209 1.791-4 4-4h1" />
    <path d="M8 10c0 2.209-1.791 4-4 4" />
    <path d="M13 4c2.209 0 4 1.791 4 4" />
    <path d="M17 8c-2.209 0-4-1.791-4-4" />
    <path d="M8 14l5-6" />
    <path d="M12 10l5 6" />
    <path d="M17 14c0 2.209 1.791 4 4 4" />
    <path d="M21 18c0-2.209-1.791-4-4-4h-1" />
  </svg>
);
