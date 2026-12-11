import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FRAGRANCES } from '../data/fragrances';
import { FragranceEditorialBand } from '../components/collection/FragranceEditorialBand';
import { PerfumeScene3D } from '../components/three/PerfumeScene3D';
import { MoroccanSeparator } from '../components/design-system/MoroccanSeparator';
import { LuxuryButton } from '../components/design-system/LuxuryButton';
import { Reveal } from '../components/design-system/Reveal';

export const CollectionPage: React.FC = () => {
  const [compareIdx, setCompareIdx] = useState(0);
  const selected = FRAGRANCES[compareIdx];

  return (
    <div className="bg-ivory text-charcoal-ink pt-28">
      {/* Header */}
      <section className="pb-16 lg:pb-24">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl space-y-5">
            <p className="text-[10px] uppercase tracking-[0.32em] text-gold-antique">
              The Collection
            </p>
            <h1 className="font-display text-5xl sm:text-7xl text-indigo-royal leading-[1.02]">
              Three Worlds You Can Wear
            </h1>
            <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed">
              LILÉORA debuts as a curated trilogy rather than an overcrowded catalog. Each edition
              commands its own architectural bottle, chromatic world, and emotional narrative.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive 3D Flacon Comparison Atelier */}
      <section className="py-16 lg:py-24 bg-indigo-royal text-ivory border-y border-gold-champagne/25">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-7">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-gold-champagne">
                  3D Flacon Atelier
                </p>
                <h2 className="font-display text-4xl sm:text-5xl mt-2">
                  Compare the Three Silhouettes
                </h2>
                <p className="text-sm text-ivory/75 mt-3 leading-relaxed">
                  Switch between the three bespoke bottle geometries—Sanctuary soft arches,
                  Dune fluid contours, and The Royal Arch—and inspect each glass tone in 360°.
                </p>
              </div>

              <div className="space-y-3" role="tablist" aria-label="Compare Fragrance Flacons">
                {FRAGRANCES.map((f, idx) => {
                  const active = idx === compareIdx;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCompareIdx(idx)}
                      className={`w-full text-left p-5 border transition-all flex items-center justify-between gap-4 ${
                        active
                          ? 'border-gold-champagne bg-white/[0.06]'
                          : 'border-ivory/15 hover:border-ivory/40'
                      }`}
                    >
                      <div>
                        <span className="text-[9.5px] uppercase tracking-[0.26em] text-lilac-soft">
                          {f.number} · {f.colorIdentityName}
                        </span>
                        <p className="font-display text-2xl text-ivory mt-0.5">{f.name}</p>
                        <p className="text-xs text-ivory/65 mt-0.5">{f.bottleName}</p>
                      </div>
                      <span
                        className="w-5 h-5 rounded-full border border-white/30 shrink-0"
                        style={{ backgroundColor: f.glassTintHex }}
                      />
                    </button>
                  );
                })}
              </div>

              <LuxuryButton to={`/fragrance/${selected.slug}`} variant="ghost-gold">
                <span>Enter {selected.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </LuxuryButton>
            </div>

            <div className="lg:col-span-7">
              <div className="p-4 sm:p-6 border border-gold-champagne/30 bg-midnight-navy/70">
                <PerfumeScene3D
                  fragrance={selected}
                  heightClass="h-[400px] sm:h-[500px]"
                  enableZoom={true}
                  showStudioControls={true}
                  ambientTone="dark"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Editorial Universe Bands */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 space-y-14">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold-antique">
                Editorial Dossiers
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-indigo-royal">
                Step Inside Each Universe
              </h2>
              <MoroccanSeparator tone="gold" className="pt-2 max-w-sm mx-auto" />
            </div>
          </Reveal>

          {FRAGRANCES.map((fragrance, index) => (
            <FragranceEditorialBand
              key={fragrance.id}
              fragrance={fragrance}
              index={index}
            />
          ))}
        </div>
      </section>
    </div>
  );
};
