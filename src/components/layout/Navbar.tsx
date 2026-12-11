import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { NAV_ITEMS } from '../../data/maison';
import { FRAGRANCES } from '../../data/fragrances';
import { LileoraEmblem, LileoraWordmark } from '../brand/LileoraMark';
import { useAtelier } from '../../context/AtelierContext';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { totalCount, openDrawer } = useAtelier();

  const isUniversePage = location.pathname.startsWith('/fragrance/');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const headerBg = isUniversePage
    ? scrolled
      ? 'bg-midnight-navy/95 backdrop-blur-md border-b border-gold-champagne/20'
      : 'bg-gradient-to-b from-black/60 to-transparent border-b border-transparent'
    : scrolled
      ? 'bg-ivory/95 backdrop-blur-md border-b border-charcoal-ink/10 shadow-[0_8px_30px_-18px_rgba(35,31,66,0.14)]'
      : 'bg-ivory/90 backdrop-blur-sm border-b border-charcoal-ink/5';

  const navTextBase = isUniversePage ? 'text-ivory/80 hover:text-gold-pale' : 'text-charcoal-ink/75 hover:text-indigo-royal';
  const navActiveClass = isUniversePage
    ? 'text-gold-champagne border-b border-gold-champagne'
    : 'text-indigo-royal border-b border-gold-champagne';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${headerBg}`}
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <Link to="/" aria-label="LILÉORA — Home" className="shrink-0">
            <LileoraWordmark
              tone={isUniversePage ? 'light' : 'dark'}
              showSubtitle={true}
              size="sm"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `py-1.5 text-[10.5px] font-sans font-medium tracking-[0.22em] uppercase transition-colors duration-300 whitespace-nowrap ${
                    isActive ? navActiveClass : navTextBase
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Controls: Coffret Selection + Mobile Menu */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={openDrawer}
              className={`relative inline-flex items-center gap-2.5 px-3.5 py-2 border transition-all duration-300 text-[10.5px] uppercase tracking-[0.2em] ${
                isUniversePage
                  ? 'border-ivory/25 text-ivory hover:border-gold-champagne'
                  : 'border-indigo-royal/20 text-indigo-royal hover:border-indigo-royal'
              }`}
              aria-label={`Open Coffret Selection (${totalCount} items)`}
            >
              <ShoppingBag className="w-3.5 h-3.5 stroke-[1.5]" />
              <span className="hidden sm:inline">Coffret</span>
              {totalCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] rounded-full bg-gold-champagne text-midnight-navy font-semibold">
                  {totalCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={`xl:hidden p-2 transition-colors ${
                isUniversePage ? 'text-ivory hover:text-gold-champagne' : 'text-indigo-royal hover:text-gold-antique'
              }`}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </header>

      {/* Dedicated Mobile & Tablet Editorial Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-50 bg-indigo-royal text-ivory flex flex-col justify-between overflow-y-auto px-6 py-7 sm:px-10"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between border-b border-ivory/15 pb-5">
              <LileoraWordmark tone="light" size="sm" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 text-ivory/80 hover:text-gold-champagne transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6 stroke-[1.5]" />
              </button>
            </div>

            <div className="my-8 space-y-6">
              <p className="text-[10px] uppercase tracking-[0.28em] text-lilac-soft">
                Navigation
              </p>
              <nav className="flex flex-col space-y-4">
                {NAV_ITEMS.map((item, idx) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `group flex items-baseline gap-4 font-display text-3xl sm:text-4xl tracking-wide transition-colors ${
                        isActive ? 'text-gold-champagne italic' : 'text-ivory hover:text-lilac-mist'
                      }`
                    }
                  >
                    <span className="font-sans text-[10px] tracking-[0.25em] text-lilac-soft/70">
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </nav>

              <div className="pt-6 border-t border-ivory/15">
                <p className="text-[10px] uppercase tracking-[0.28em] text-gold-champagne mb-4">
                  Enter a Fragrance Universe
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {FRAGRANCES.map((f) => (
                    <Link
                      key={f.id}
                      to={`/fragrance/${f.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="p-3.5 border border-ivory/15 hover:border-gold-champagne/60 transition-colors bg-white/[0.03]"
                    >
                      <span className="block text-[9px] uppercase tracking-[0.22em] text-lilac-soft">
                        {f.number} · {f.colorIdentityName}
                      </span>
                      <span className="mt-1 block font-display text-lg text-ivory">
                        {f.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-5 border-t border-ivory/15 text-[10px] uppercase tracking-[0.22em] text-ivory/60">
              <span>“We create worlds you can wear.”</span>
              <LileoraEmblem size={24} tone="gold" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
