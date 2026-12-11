import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'outline-light' | 'ghost-gold';

interface LuxuryButtonProps {
  children: React.ReactNode;
  to?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: ButtonVariant;
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-indigo-royal text-ivory border border-indigo-royal hover:bg-indigo-deep hover:border-gold-champagne/60',
  secondary:
    'bg-transparent text-indigo-royal border border-indigo-royal/30 hover:border-indigo-royal hover:bg-indigo-royal/5',
  'outline-light':
    'bg-transparent text-ivory border border-ivory/40 hover:border-gold-champagne hover:text-gold-pale',
  'ghost-gold':
    'bg-gold-champagne/10 text-gold-champagne border border-gold-champagne/50 hover:bg-gold-champagne hover:text-midnight-navy',
};

export const LuxuryButton: React.FC<LuxuryButtonProps> = ({
  children,
  to,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  disabled = false,
  ariaLabel,
}) => {
  const baseClasses =
    'inline-flex items-center justify-center gap-3 px-7 py-3.5 text-[11px] font-sans font-medium uppercase tracking-[0.22em] transition-all duration-300 disabled:opacity-45 disabled:cursor-not-allowed';

  const combined = `${baseClasses} ${VARIANT_CLASSES[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combined} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combined}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
};
