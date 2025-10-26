
import React from 'react';

interface LoaderProps {
  text: string;
}

export const Loader: React.FC<LoaderProps> = ({ text }) => (
  <div className="flex flex-col items-center justify-center space-y-4 text-center">
    <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-orange-500"></div>
    <p className="text-orange-400 text-lg tracking-wider">{text}</p>
  </div>
);
