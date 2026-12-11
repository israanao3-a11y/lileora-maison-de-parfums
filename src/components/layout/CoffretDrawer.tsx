import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, Trash2, X, CheckCircle2 } from 'lucide-react';
import { useAtelier } from '../../context/AtelierContext';
import { LuxuryButton } from '../design-system/LuxuryButton';
import { MoroccanSeparator } from '../design-system/MoroccanSeparator';

export const CoffretDrawer: React.FC = () => {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCoffret,
    estimatedTotalMad,
    getFragrance,
  } = useAtelier();

  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [emailError, setEmailError] = useState('');

  const handleRequestAllocation = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inquiryEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address for your preview dossier.');
      return;
    }
    setEmailError('');
    setInquirySubmitted(true);
  };

  const handleReset = () => {
    setInquirySubmitted(false);
    setInquiryEmail('');
    clearCoffret();
    closeDrawer();
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-50 bg-midnight-navy/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-ivory text-charcoal-ink shadow-2xl border-l border-gold-champagne/25 flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Private Coffret Selection"
          >
            <div className="px-7 py-6 border-b border-charcoal-ink/10 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-gold-antique">
                  Maison Allocation Preview
                </p>
                <h2 className="font-display text-2xl text-indigo-royal mt-0.5">
                  Your Discovery Coffret
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                className="p-2 text-charcoal-muted hover:text-indigo-royal transition-colors"
                aria-label="Close Coffret Drawer"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-7 py-6 space-y-6">
              {inquirySubmitted ? (
                <div className="py-10 text-center space-y-5">
                  <CheckCircle2 className="w-10 h-10 text-emerald-moroccan mx-auto stroke-[1.25]" />
                  <h3 className="font-display text-3xl text-indigo-royal">
                    Preview Dossier Recorded
                  </h3>
                  <p className="text-sm text-charcoal-muted leading-relaxed">
                    Thank you. Your pre-launch preference dossier for{' '}
                    <span className="text-indigo-royal font-medium">{inquiryEmail}</span> has been
                    composed locally in this preview experience.
                  </p>
                  <div className="p-4 bg-ivory-soft border border-gold-champagne/30 text-xs text-charcoal-muted leading-relaxed">
                    Notice: LILÉORA is currently in conceptual preview prior to official launch.
                    No payment was charged and no live order was transmitted.
                  </div>
                  <LuxuryButton variant="secondary" onClick={handleReset} className="w-full">
                    Return to Maison
                  </LuxuryButton>
                </div>
              ) : items.length === 0 ? (
                <div className="py-14 text-center space-y-4">
                  <p className="font-display italic text-2xl text-indigo-royal">
                    Your coffret awaits its first world.
                  </p>
                  <p className="text-xs text-charcoal-muted max-w-xs mx-auto leading-relaxed">
                    Explore our three signature creations—The Lost Garden, Desert Whisper, or
                    Midnight in Fez—to compose a private selection.
                  </p>
                  <div className="pt-2">
                    <LuxuryButton to="/collection" onClick={closeDrawer} variant="primary">
                      Explore Collection
                    </LuxuryButton>
                  </div>
                </div>
              ) : (
                <>
                  <ul className="space-y-5">
                    {items.map((item) => {
                      const fragrance = getFragrance(item.fragranceId);
                      if (!fragrance) return null;
                      const unitPrice =
                        item.format === 'flacon-100ml'
                          ? fragrance.samplePriceMad
                          : Math.round(fragrance.samplePriceMad * 0.18);

                      return (
                        <li
                          key={`${item.fragranceId}-${item.format}`}
                          className="flex gap-4 pb-5 border-b border-charcoal-ink/10"
                        >
                          <img
                            src={fragrance.image}
                            alt={fragrance.name}
                            className="w-20 h-24 object-cover arch-frame-subtle border border-gold-champagne/30 shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-[9.5px] uppercase tracking-[0.2em] text-gold-antique">
                                  {fragrance.colorIdentityName}
                                </p>
                                <h3 className="font-display text-lg text-indigo-royal leading-tight">
                                  {fragrance.name}
                                </h3>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.fragranceId, item.format)}
                                className="text-charcoal-muted hover:text-indigo-royal p-1"
                                aria-label={`Remove ${fragrance.name}`}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <p className="text-xs text-charcoal-muted mt-1">
                              {item.format === 'flacon-100ml'
                                ? '100 ml Sculpted Flacon (Sample Estimate)'
                                : '10 ml Discovery Vial (Sample Estimate)'}
                            </p>
                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center border border-charcoal-ink/15">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.fragranceId, item.format, -1)}
                                  className="px-2.5 py-1 hover:bg-ivory-soft transition-colors"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="px-3 text-xs font-medium">{item.quantity}</span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.fragranceId, item.format, 1)}
                                  className="px-2.5 py-1 hover:bg-ivory-soft transition-colors"
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                              <span className="text-xs font-medium text-indigo-royal">
                                {(unitPrice * item.quantity).toLocaleString()} MAD
                              </span>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <MoroccanSeparator tone="gold" />

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-charcoal-muted uppercase tracking-[0.16em]">
                        Illustrative Valuation
                      </span>
                      <span className="font-display text-xl text-indigo-royal">
                        {estimatedTotalMad.toLocaleString()} MAD
                      </span>
                    </div>
                    <p className="text-[11px] text-charcoal-muted leading-relaxed">
                      Pre-launch conceptual preview: no online payment is processed. Submit your
                      email below to register interest for private salon allocation.
                    </p>
                  </div>

                  <form onSubmit={handleRequestAllocation} className="space-y-3 pt-2" noValidate>
                    <label htmlFor="coffret-email" className="sr-only">
                      Email for Private Allocation Dossier
                    </label>
                    <input
                      id="coffret-email"
                      type="email"
                      value={inquiryEmail}
                      onChange={(e) => setInquiryEmail(e.target.value)}
                      placeholder="your.name@example.com"
                      className="w-full px-4 py-3 bg-white border border-charcoal-ink/20 text-sm text-charcoal-ink placeholder:text-charcoal-muted/60"
                    />
                    {emailError && (
                      <p className="text-xs text-amber-desert" role="alert">
                        {emailError}
                      </p>
                    )}
                    <LuxuryButton type="submit" variant="primary" className="w-full">
                      Register Allocation Interest
                    </LuxuryButton>
                  </form>
                </>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
