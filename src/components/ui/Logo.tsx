import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'dark', className = '' }) => {
  return (
    <div className={`inline-flex items-center ${className}`}>
      <img
        src={variant === 'light' ? '/images/pragati-logo-light.png' : '/images/pragati-logo.png'}
        alt="Pragati AI"
        className={`h-11 sm:h-12 w-auto object-contain ${
          variant === 'light' ? 'mix-blend-screen' : ''
        }`}
      />
    </div>
  );
};
