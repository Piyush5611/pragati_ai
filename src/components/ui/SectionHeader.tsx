import React from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  align = 'center',
  className = '',
}) => {
  const alignClasses = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-2xl';

  return (
    <div className={`${alignClasses} ${className}`}>
      {eyebrow && (
        <span className="inline-flex items-center rounded-full border border-[#16A34A]/20 bg-[#F0FDF4] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#16A34A] mb-4">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold tracking-tight text-[#101B35] sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-[#64748B] sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};
