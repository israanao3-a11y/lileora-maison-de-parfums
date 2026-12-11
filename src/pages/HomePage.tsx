import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FRAGRANCES } from '../data/fragrances';
import { HERITAGE_PILLARS, PERFUMERY_PRINCIPLES } from '../data/maison';
import { PerfumeScene3D } from '../components/three/PerfumeScene3D';
import { LileoraEmblem } from '../components/brand/LileoraMark';
import { MoroccanSeparator } from '../components/design-system/MoroccanSeparator';
import { ArchFrame } from '../components/design-system/ArchFrame';
import { LuxuryButton } from '../components/design-system/LuxuryButton';
import { Reveal } from '../components/design-system/Reveal';
import { FragranceEditorialBand } from '../components/collection/FragranceEditorialBand';

export const HomePage: React.FC = () => {
  const [heroFragranceIdx, setHeroFragranceIdx] = useState(2); // Default: Midnight in Fez (The Royal Arch)
  const activeHeroFragrance = FRAGRANCES[heroFragranceIdx];

  return (
    <div className="bg-ivory text-charcoal-ink">
      {/* =====================================================================
          SECTION 1 — CINEMATIC HERO
         ===================================================================== */}
      <section className="relative min-h-screen pt-24 pb-16 lg:pt-28 lg:pb-20 overflow-hidden flex items-center">
        {/* Background Editorial Riad Architecture */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-salon.jpg"
            alt="Minimalist Moroccan limestone arch courtyard bathed in warm morning light"
            className="w-full h-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ivory via-ivory/88 to-ivory/35" />
          <div className="absolute inset-0 bg-gradient-to-b from-ivory/70 via-transparent to-ivory" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto w-full px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Editorial Campaign Typography */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-7"
            >
              <div className="inline-flex items-center gap-3">
                <LileoraEmblem size={28} tone="dark" />
                <span className="text-[10px] font-sans uppercase tracking-[0.34em] text-gold-antique">
                  Moroccan Artistic Haute Parfumerie
                </span>
              </div>

              <div>
                <h1 className="font-display text-5xl sm:text-7xl xl:text-[84px] font-normal tracking-[0.14em] text-indigo-royal leading-[0.95]">
                  LILÉORA
                </h1>
                <p className="mt-3 text-xs sm:text-sm font-sans uppercase tracking-[0.36em] text-charcoal-muted">
                  MAISON DE PARFUMS
                </p>
              </div>

              <div className="engraved-rule max-w-xs" />

              <blockquote className="font-display italic text-2xl sm:text-3xl lg:text-[34px] text-indigo-royal leading-snug max-w-lg">
                “We don’t create perfumes.
                <br />
                We create worlds you can wear.”
              </blockquote>

              <p className="text-sm sm:text-[15px] text-charcoal-muted leading-relaxed max-w-md">
                Born from the dialogue between Moroccan architectural poise and the blue-violet
                grace of the lilac flower, each LILÉORA creation opens an atmospheric world of
                light, memory, and emotion.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <LuxuryButton to="/collection" variant="primary">
                  <span>Explore the Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </LuxuryButton>
                <LuxuryButton to="/story" variant="secondary">
                  <span>Discover Our Story</span>
                </LuxuryButton>
              </div>
            </motion.div>

            {/* Central 3D Flacon Showcase with Architectural Framing */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative arch-frame border border-gold-champagne/40 bg-ivory/45 backdrop-blur-sm p-4 sm:p-6 shadow-[0_30px_80px_-24px_rgba(35,31,66,0.18)]">
                <PerfumeScene3D
                  fragrance={activeHeroFragrance}
                  heightClass="h-[360px] sm:h-[440px] lg:h-[470px]"
                  enableZoom={false}
                  showStudioControls={false}
                  ambientTone="light"
                />

                {/* Signature Flacon Selector Bar */}
                <div className="mt-3 pt-4 border-t border-indigo-royal/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-[9.5px] uppercase tracking-[0.26em] text-gold-antique">
                      3D Flacon Study · {activeHeroFragrance.colorIdentityName}
                    </p>
                    <p className="font-display text-xl text-indigo-royal">
                      {activeHeroFragrance.name} — {activeHeroFragrance.bottleName}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5" role="tablist" aria-label="Select hero 3D flacon">
                    {FRAGRANCES.map((f, idx) => {
                      const active = idx === heroFragranceIdx;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setHeroFragranceIdx(idx)}
                          className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] border transition-all ${
                            active
                              ? 'bg-indigo-royal text-ivory border-indigo-royal'
                              : 'bg-ivory/70 text-indigo-royal/75 border-indigo-royal/20 hover:border-indigo-royal'
                          }`}
                        >
                          {f.number}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 — BRAND PHILOSOPHY
         ===================================================================== */}
      <section className="py-24 sm:py-32 bg-ivory-soft zellige-lattice-light border-y border-charcoal-ink/8">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-4 space-y-4">
                <p className="text-[10px] uppercase tracking-[0.3em] text-gold-antique">
                  01 · Philosophy
                </p>
                <h2 className="font-display text-4xl sm:text-5xl text-indigo-royal leading-[1.08]">
                  An Imaginary Journey in Glass & Light
                </h2>
                <div className="w-12 h-px bg-lilac-dust pt-2" />
              </div>

              <div className="lg:col-span-8 space-y-7">
                <p className="font-display text-2xl sm:text-3xl text-indigo-royal/90 leading-relaxed">
                  A fragrance should never merely sit upon the skin like an accessory. It should
                  unlock an unseen threshold—a quiet courtyard at dawn, an endless ridge of warm
                  sand, a lantern-lit archway after midnight.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2 text-sm text-charcoal-muted leading-relaxed">
                  <p>
                    Inspired by the rare duality of the lilac blossom—suspended between royal
                    indigo depth and delicate violet luminosity—LILÉORA unites international
                    editorial discipline with Moroccan artistic soul.
                  </p>
                  <p>
                    Each edition is conceived as a complete sensory universe: a distinct colour
                    language, an original sculptural flacon, an architectural mood, and a story
                    composed to be worn privately.
                  </p>
                </div>

                <div className="pt-2">
                  <LuxuryButton to="/story" variant="secondary">
                    Read the Maison Manifesto
                  </LuxuryButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3 — THE COLLECTION (THREE SIGNATURE UNIVERSES)
         ===================================================================== */}
      <section id="collection" className="py-24 sm:py-32 bg-ivory">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center space-y-4 mb-16 sm:mb-20">
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold-antique">
                02 · The Signature Trilogy
              </p>
              <h2 className="font-display text-4xl sm:text-6xl text-indigo-royal">
                Three Universes to Inhabit
              </h2>
              <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
                Every creation possesses its own silhouette, colour temperature, and narrative
                world. Select a fragrance to step inside its atmosphere.
              </p>
              <MoroccanSeparator tone="gold" className="pt-4 max-w-md mx-auto" />
            </div>
          </Reveal>

          <div className="space-y-12 lg:space-y-16">
            {FRAGRANCES.map((fragrance, index) => (
              <FragranceEditorialBand
                key={fragrance.id}
                fragrance={fragrance}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4 — MOROCCAN HERITAGE
         ===================================================================== */}
      <section className="py-24 sm:py-32 bg-indigo-royal text-ivory relative overflow-hidden">
        <div className="absolute inset-0 zellige-lattice-dark pointer-events-none" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <ArchFrame borderTone="gold" variant="arch" className="max-w-md mx-auto">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src="/images/heritage-craft.jpg"
                      alt="Hand-carved Moroccan geometric plaster beside brushed brass and matte ivory-indigo zellige tilework"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </ArchFrame>
              </Reveal>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <Reveal>
                <p className="text-[10px] uppercase tracking-[0.32em] text-gold-champagne">
                  03 · Moroccan Heritage
                </p>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-ivory leading-[1.06] mt-3">
                  Heritage as Architectural Language, Never Ornament
                </h2>
                <p className="text-sm sm:text-base text-ivory/75 leading-relaxed max-w-2xl mt-4">
                  LILÉORA draws from centuries of Moroccan and Andalusian spatial mastery—carved
                  plaster (gebs), Fez cedarwood, serene zellige geometry, and hand-turned brass—distilled
                  into clean modern lines.
                </p>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                {HERITAGE_PILLARS.map((pillar) => (
                  <Reveal key={pillar.id}>
                    <div className="border-t border-gold-champagne/35 pt-4 space-y-2.5">
                      <span className="font-display italic text-lg text-lilac-soft">
                        {pillar.roman}
                      </span>
                      <h3 className="font-display text-xl text-ivory">{pillar.title}</h3>
                      <p className="text-xs text-ivory/70 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <div className="pt-2">
                <LuxuryButton to="/heritage" variant="outline-light">
                  <span>Explore Architectural Influences</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </LuxuryButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5 — THE ART OF PERFUMERY
         ===================================================================== */}
      <section className="py-24 sm:py-32 bg-ivory">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-8 order-2 lg:order-1">
              <Reveal>
                <p className="text-[10px] uppercase tracking-[0.32em] text-gold-antique">
                  04 · The Art of Perfumery
                </p>
                <h2 className="font-display text-4xl sm:text-5xl text-indigo-royal leading-[1.08] mt-3">
                  Composition Shaped by Atmosphere & Restraint
                </h2>
                <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed mt-4">
                  Our perfumery discipline begins with light, stone, and emotion rather than trends.
                  As formulations are finalized in the atelier, each fragrance universe exposes a
                  transparent note architecture ready for verified ingredient publication.
                </p>
              </Reveal>

              <div className="space-y-5">
                {PERFUMERY_PRINCIPLES.map((item) => (
                  <Reveal key={item.number}>
                    <div className="p-5 bg-ivory-soft border border-charcoal-ink/10 flex gap-5">
                      <span className="font-display text-2xl text-gold-antique shrink-0">
                        {item.number}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl text-indigo-royal">{item.title}</h3>
                        <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed mt-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <LuxuryButton to="/perfumery" variant="secondary">
                <span>Enter the Perfumery Atelier</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </LuxuryButton>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <Reveal>
                <div className="relative p-3 border border-gold-champagne/35">
                  <img
                    src="/images/perfumery-atelier.jpg"
                    alt="Minimalist travertine perfumer's organ with glass essence flacons, lilac blossom, iris root, and brass precision weights"
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6 — SIGNATURE EXPERIENCE (BOTTLE & PACKAGING PHILOSOPHY)
         ===================================================================== */}
      <section className="py-24 sm:py-32 bg-ivory-soft border-t border-charcoal-ink/8">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="relative p-3 border border-indigo-royal/15 bg-ivory">
                  <img
                    src="/images/signature-coffret.jpg"
                    alt="Minimalist warm ivory linen perfume presentation coffret lined in midnight indigo silk on honed travertine"
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <Reveal>
                <p className="text-[10px] uppercase tracking-[0.32em] text-gold-antique">
                  05 · The Signature Object
                </p>
                <h2 className="font-display text-4xl sm:text-5xl text-indigo-royal leading-[1.08] mt-3">
                  Heavy Optical Glass, Brushed Brass & Ceremonial Reveal
                </h2>
                <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed mt-4">
                  Every LILÉORA flacon is envisioned as a permanent sculptural object—thick crystal
                  bases that catch natural light, distinct architectural silhouettes per fragrance,
                  and weighted metallic caps designed to feel quiet and deliberate in the hand.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-charcoal-ink/10 text-xs text-charcoal-muted">
                  <div>
                    <p className="uppercase tracking-[0.2em] text-indigo-royal font-medium mb-1.5">
                      Architectural Coffret
                    </p>
                    <p className="leading-relaxed">
                      Textured warm ivory linen case with hairline gold framing and a recessed
                      midnight-indigo raw silk cradle.
                    </p>
                  </div>
                  <div>
                    <p className="uppercase tracking-[0.2em] text-indigo-royal font-medium mb-1.5">
                      Tactile Permanence
                    </p>
                    <p className="leading-relaxed">
                      Zero disposable plastic excess; every vessel is designed to remain on a vanity
                      like a piece of contemporary Moroccan sculpture.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7 — FINAL BRAND STATEMENT
         ===================================================================== */}
      <section className="py-28 sm:py-36 bg-midnight-navy text-ivory relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(184,173,210,0.14),transparent_60%)] pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center space-y-8">
          <Reveal>
            <div className="flex justify-center">
              <LileoraEmblem size={48} tone="gold" />
            </div>
            <p className="text-[10px] uppercase tracking-[0.36em] text-lilac-soft mt-6">
              LILÉORA — Maison de Parfums
            </p>
            <h2 className="font-display italic text-4xl sm:text-6xl text-ivory leading-tight mt-4">
              “We don’t create perfumes.
              <br />
              We create worlds you can wear.”
            </h2>
            <p className="text-sm sm:text-base text-ivory/70 max-w-xl mx-auto leading-relaxed mt-6">
              Step into The Lost Garden, follow the horizon of Desert Whisper, or cross the
              lantern-lit threshold of Midnight in Fez.
            </p>
            <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
              <LuxuryButton to="/collection" variant="ghost-gold">
                <span>Explore the Collection</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </LuxuryButton>
              <LuxuryButton to="/contact" variant="outline-light">
                <span>Contact the Maison</span>
              </LuxuryButton>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
