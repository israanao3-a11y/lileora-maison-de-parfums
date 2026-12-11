import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FragranceUniverse } from '../../data/fragrances';
import { ArchFrame } from '../design-system/ArchFrame';
import { LuxuryButton } from '../design-system/LuxuryButton';
import { Reveal } from '../design-system/Reveal';

interface FragranceEditorialBandProps {
  fragrance: FragranceUniverse;
  index: number;
}

/**
 * Editorial, asymmetrical showcase band for each signature fragrance.
 * Deliberately avoids ordinary e-commerce grid cards.
 */
export const FragranceEditorialBand: React.FC<FragranceEditorialBandProps> = ({
  fragrance,
  index,
}) => {
  const isReversed = index % 2 === 1;

  return (
    <Reveal>
      <article
        className="relative overflow-hidden border transition-colors duration-500"
        style={{
          backgroundColor: fragrance.theme.pageBg,
          color: fragrance.theme.textPrimary,
          borderColor: 'rgba(200, 169, 110, 0.25)',
        }}
      >
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12 p-6 sm:p-10 lg:p-14`}
        >
          {/* Visual Atmosphere inside Moroccan Arch */}
          <div
            className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
          >
            <Link
              to={`/fragrance/${fragrance.slug}`}
              className="group block focus-visible:outline-gold-champagne"
              aria-label={`Enter the universe of ${fragrance.name}`}
            >
              <ArchFrame borderTone="gold" variant="pointed" className="max-w-md mx-auto">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={fragrance.image}
                    alt={fragrance.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-ivory/90">
                    <span>Universe {fragrance.number}</span>
                    <span>{fragrance.colorIdentityName}</span>
                  </div>
                </div>
              </ArchFrame>
            </Link>
          </div>

          {/* Narrative & Bottle Identity */}
          <div
            className={`lg:col-span-7 space-y-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
          >
            <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.28em]">
              <span style={{ color: fragrance.theme.accentSoftHex }}>
                Creation {fragrance.number}
              </span>
              <span className="opacity-35">·</span>
              <span style={{ color: fragrance.theme.accentHex }}>
                {fragrance.colorIdentityName}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal tracking-wide">
                {fragrance.name}
              </h3>
              <p
                className="font-display italic text-xl sm:text-2xl"
                style={{ color: fragrance.theme.accentHex }}
              >
                {fragrance.storyTitle}
              </p>
            </div>

            <p
              className="text-sm sm:text-base leading-relaxed max-w-xl"
              style={{ color: fragrance.theme.textSecondary }}
            >
              {fragrance.cinematicIntro}
            </p>

            {/* Bottle Architecture Spec Strip */}
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t"
              style={{ borderColor: 'rgba(255,255,255,0.12)' }}
            >
              <div>
                <p className="text-[9.5px] uppercase tracking-[0.24em] text-gold-champagne">
                  Flacon Architecture
                </p>
                <p className="mt-1 text-xs leading-relaxed opacity-85">
                  {fragrance.bottleName} — {fragrance.bottleDirection[0]}
                </p>
              </div>
              <div>
                <p className="text-[9.5px] uppercase tracking-[0.24em] text-gold-champagne">
                  Crown & Material
                </p>
                <p className="mt-1 text-xs leading-relaxed opacity-85">
                  {fragrance.capMaterialName} · {fragrance.colorIdentityName} Glass
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <LuxuryButton
                to={`/fragrance/${fragrance.slug}`}
                variant="ghost-gold"
              >
                <span>Enter This Universe</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </LuxuryButton>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
};
