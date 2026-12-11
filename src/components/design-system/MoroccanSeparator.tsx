import React from 'react';

interface MoroccanSeparatorProps {
  tone?: 'gold' | 'lilac' | 'light';
  className?: string;
}

/**
 * Restrained zellige-inspired section separator: a single central 8-point
 * architectural diamond flanked by hairline brass gradients.
 */
export const MoroccanSeparator: React.FC<MoroccanSeparatorProps> = ({
  tone = 'gold',
  className = '',
}) => {
  const lineClass =
    tone === 'lilac' ? 'engraved-rule-lilac' : 'engraved-rule';
  const stroke =
    tone === 'lilac' ? '#B8ADD2' : tone === 'light' ? '#FAF7F2' : '#C8A96E';

  return (
    <div
      className={`flex items-center justify-center gap-4 w-full ${className}`}
      aria-hidden="true"
    >
      <div className={`flex-1 ${lineClass}`} />
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect
          x="6.5"
          y="6.5"
          width="11"
          height="11"
          stroke={stroke}
          strokeOpacity="0.65"
          strokeWidth="0.9"
        />
        <rect
          x="6.5"
          y="6.5"
          width="11"
          height="11"
          transform="rotate(45 12 12)"
          stroke={stroke}
          strokeOpacity="0.65"
          strokeWidth="0.9"
        />
        <circle cx="12" cy="12" r="1.5" fill={stroke} fillOpacity="0.8" />
      </svg>
      <div className={`flex-1 ${lineClass}`} />
    </div>
  );
};
