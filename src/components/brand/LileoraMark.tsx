import React from 'react';

interface LileoraMarkProps {
  className?: string;
  size?: number;
  tone?: 'dark' | 'light' | 'gold';
}

/**
 * LILÉORA Architectural Medallion:
 * Synthesizes a four-petal stylized lilac corolla nested inside an 8-point
 * Moroccan geometric star-arch symmetry.
 */
export const LileoraEmblem: React.FC<LileoraMarkProps> = ({
  className = '',
  size = 36,
  tone = 'gold',
}) => {
  const strokeColor =
    tone === 'light' ? '#FAF7F2' : tone === 'dark' ? '#231F42' : '#C8A96E';
  const accentColor =
    tone === 'light' ? '#B8ADD2' : tone === 'dark' ? '#8F82B0' : '#B8ADD2';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer architectural octagon-medallion */}
      <circle cx="32" cy="32" r="29" stroke={strokeColor} strokeWidth="1" strokeOpacity="0.65" />
      <rect
        x="14"
        y="14"
        width="36"
        height="36"
        stroke={strokeColor}
        strokeWidth="0.85"
        strokeOpacity="0.45"
      />
      <rect
        x="14"
        y="14"
        width="36"
        height="36"
        transform="rotate(45 32 32)"
        stroke={strokeColor}
        strokeWidth="0.85"
        strokeOpacity="0.45"
      />
      {/* Stylized 4-petal lilac corolla in Moroccan symmetry */}
      <path
        d="M32 10C35.5 18 35.5 24 32 32C28.5 24 28.5 18 32 10Z"
        stroke={strokeColor}
        strokeWidth="1.15"
      />
      <path
        d="M32 54C35.5 46 35.5 40 32 32C28.5 40 28.5 46 32 54Z"
        stroke={strokeColor}
        strokeWidth="1.15"
      />
      <path
        d="M10 32C18 28.5 24 28.5 32 32C24 35.5 18 35.5 10 32Z"
        stroke={strokeColor}
        strokeWidth="1.15"
      />
      <path
        d="M54 32C46 28.5 40 28.5 32 32C40 35.5 46 35.5 54 32Z"
        stroke={strokeColor}
        strokeWidth="1.15"
      />
      {/* Delicate lilac core */}
      <circle cx="32" cy="32" r="2.6" fill={accentColor} />
    </svg>
  );
};

interface LileoraWordmarkProps {
  tone?: 'dark' | 'light';
  showSubtitle?: boolean;
  showEmblem?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const LileoraWordmark: React.FC<LileoraWordmarkProps> = ({
  tone = 'dark',
  showSubtitle = true,
  showEmblem = true,
  size = 'md',
}) => {
  const titleColor = tone === 'light' ? 'text-ivory' : 'text-indigo-royal';
  const subColor = tone === 'light' ? 'text-gold-pale/80' : 'text-charcoal-muted';
  const sizeClass =
    size === 'lg'
      ? 'text-3xl sm:text-4xl tracking-[0.34em]'
      : size === 'sm'
        ? 'text-lg tracking-[0.26em]'
        : 'text-xl sm:text-2xl tracking-[0.3em]';

  return (
    <div className="inline-flex items-center gap-3">
      {showEmblem && (
        <LileoraEmblem
          size={size === 'lg' ? 40 : size === 'sm' ? 26 : 32}
          tone={tone === 'light' ? 'gold' : 'dark'}
        />
      )}
      <div className="flex flex-col leading-none">
        <span className={`font-display font-medium uppercase ${sizeClass} ${titleColor}`}>
          LILÉORA
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 font-sans text-[9px] sm:text-[10px] uppercase tracking-[0.32em] ${subColor}`}
          >
            Maison de Parfums
          </span>
        )}
      </div>
    </div>
  );
};
