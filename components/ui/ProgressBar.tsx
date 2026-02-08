
import React from 'react';

interface ProgressBarProps {
  value: number;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ value, className }) => {
  const safeValue = Math.max(0, Math.min(100, value));
  return (
    <div className={`w-full bg-gray-200 rounded-full h-4 ${className}`}>
      <div
        className="bg-teal-600 h-4 rounded-full transition-all duration-500 ease-out"
        style={{ width: `${safeValue}%` }}
      ></div>
    </div>
  );
};
