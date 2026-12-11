import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS, MAISON_SAMPLE_INFO } from '../../data/maison';
import { FRAGRANCES } from '../../data/fragrances';
import { LileoraWordmark } from '../brand/LileoraMark';
import { MoroccanSeparator } from '../design-system/MoroccanSeparator';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-midnight-navy text-ivory border-t border-gold-champagne/20">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <LileoraWordmark tone="light" size="md" />
            <p className="font-display italic text-xl text-ivory/90 max-w-md leading-relaxed">
              “We don’t create perfumes. We create worlds you can wear.”
            </p>
            <p className="text-xs text-ivory/65 leading-relaxed max-w-md">
              A Moroccan luxury artistic perfume house uniting contemporary editorial restraint
              with architectural heritage, sculptural crystal flacons, and narrative perfumery.
            </p>
          </div>

          {/* Maison Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="text-[10px] font-sans uppercase tracking-[0.28em] text-gold-champagne">
              The Maison
            </h2>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-xs uppercase tracking-[0.18em] text-ivory/75 hover:text-gold-pale transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* The Three Universes */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="text-[10px] font-sans uppercase tracking-[0.28em] text-gold-champagne">
              Signature Universes
            </h2>
            <ul className="space-y-3">
              {FRAGRANCES.map((f) => (
                <li key={f.id}>
                  <Link
                    to={`/fragrance/${f.slug}`}
                    className="group block border-b border-ivory/10 pb-2.5 hover:border-gold-champagne/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-lg text-ivory group-hover:text-gold-pale transition-colors">
                        {f.name}
                      </span>
                      <span className="text-[9.5px] uppercase tracking-[0.22em] text-lilac-soft">
                        {f.colorIdentityName}
                      </span>
                    </div>
                    <span className="text-xs text-ivory/55">{f.storyTitle}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <MoroccanSeparator tone="gold" className="my-6" />

        <div className="pt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-[11px] text-ivory/55">
          <p>{MAISON_SAMPLE_INFO.statusNotice}</p>
          <div className="flex flex-wrap items-center gap-6 shrink-0 uppercase tracking-[0.18em] text-[10px]">
            <span>{MAISON_SAMPLE_INFO.salonAddress}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
