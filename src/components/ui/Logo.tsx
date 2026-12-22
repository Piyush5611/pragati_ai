import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'dark', className = '' }) => {
  return (
    <div
      className={`inline-flex items-center ${
        variant === 'light'
          ? 'rounded-xl bg-white px-3.5 py-2 shadow-xs'
          : ''
      } ${className}`}
    >
      <img
        src="/images/Pragati-logo.png"
        alt="Pragati AI"
        className="h-11 sm:h-12 w-auto object-contain"
      />
    </div>
  );
};
