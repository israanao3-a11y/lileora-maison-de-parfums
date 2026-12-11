import React from 'react';

interface ArchFrameProps {
  children: React.ReactNode;
  className?: string;
  borderTone?: 'gold' | 'lilac' | 'subtle';
  variant?: 'pointed' | 'arch';
}

/**
 * Moroccan architectural framing element with restrained outer engraved border.
 */
export const ArchFrame: React.FC<ArchFrameProps> = ({
  children,
  className = '',
  borderTone = 'gold',
  variant = 'arch',
}) => {
  const borderColor =
    borderTone === 'lilac'
      ? 'border-lilac-soft/35'
      : borderTone === 'subtle'
        ? 'border-charcoal-ink/15'
        : 'border-gold-champagne/40';

  const shapeClass = variant === 'pointed' ? 'arch-frame-subtle' : 'arch-frame';

  return (
    <div className={`relative p-2.5 sm:p-3 border ${borderColor} ${shapeClass} ${className}`}>
      <div className={`overflow-hidden w-full h-full ${shapeClass}`}>{children}</div>
    </div>
  );
};
