import React from 'react';
import { ArrowRight } from 'lucide-react';
import { LileoraEmblem } from '../components/brand/LileoraMark';
import { ArchFrame } from '../components/design-system/ArchFrame';
import { MoroccanSeparator } from '../components/design-system/MoroccanSeparator';
import { LuxuryButton } from '../components/design-system/LuxuryButton';
import { Reveal } from '../components/design-system/Reveal';

export const StoryPage: React.FC = () => {
  return (
    <div className="bg-ivory text-charcoal-ink pt-28">
      {/* Hero Title */}
      <section className="pb-20 lg:pb-28">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl space-y-6">
            <p className="text-[10px] uppercase tracking-[0.32em] text-gold-antique">
              Our Story · Maison Philosophy
            </p>
            <h1 className="font-display text-5xl sm:text-7xl text-indigo-royal leading-[1.03]">
              “We don’t create perfumes. We create worlds you can wear.”
            </h1>
            <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed">
              LILÉORA is conceived as a contemporary Moroccan luxury perfume house where fragrance
              is experienced as architecture, memory, and quiet emotional immersion.
            </p>
          </div>

          <MoroccanSeparator tone="lilac" className="mt-14" />
        </div>
      </section>

      {/* The Lilac Inspiration & Hybrid Luxury */}
      <section className="pb-24">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <ArchFrame borderTone="lilac" variant="arch">
                <img
                  src="/images/hero-salon.jpg"
                  alt="Minimalist Moroccan limestone archway casting quiet morning light"
                  className="w-full aspect-[4/5] object-cover"
                />
              </ArchFrame>
            </Reveal>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <div className="flex items-center gap-3">
                <LileoraEmblem size={30} tone="dark" />
                <span className="text-[10px] uppercase tracking-[0.28em] text-lilac-dust">
                  The Lilac Duality
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl text-indigo-royal leading-tight mt-3">
                Between Royal Indigo & Delicate Lilac
              </h2>
              <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed mt-4">
                The identity of LILÉORA is rooted in the lilac flower—neither wholly blue nor
                simply violet, shifting effortlessly between sunlit softness and evening depth.
                Our emblem captures this balance: four stylized petals nested within an eight-point
                Moroccan geometric medallion.
              </p>
              <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
                This chromatic tension defines our visual architecture: luminous Warm Ivory spaces
                that invite contemplation, opening into deeper atmospheric universes when a visitor
                steps into an individual fragrance.
              </p>

              <div className="p-5 bg-ivory-soft border-l-2 border-gold-champagne text-xs text-charcoal-muted leading-relaxed mt-6">
                <strong className="text-indigo-royal uppercase tracking-[0.18em] block mb-1">
                  Conceptual Maison Preview
                </strong>
                LILÉORA is currently presented as a pre-launch creative house showcase. No
                fabricated awards, historical myths, or synthetic reviews are claimed; the Maison’s
                focus rests entirely on artistic direction and sensory storytelling.
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Editorial Three-Pillar Ethos */}
      <section className="py-24 bg-indigo-royal text-ivory">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="space-y-3 border-t border-gold-champagne/40 pt-5">
                <span className="text-[10px] uppercase tracking-[0.26em] text-gold-champagne">
                  I · International Poise
                </span>
                <h3 className="font-display text-3xl">French Haute Parfumerie Discipline</h3>
                <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
                  Clean editorial typography, generous negative space, and restrained detailing
                  worthy of a timeless international luxury house.
                </p>
              </div>
              <div className="space-y-3 border-t border-gold-champagne/40 pt-5">
                <span className="text-[10px] uppercase tracking-[0.26em] text-gold-champagne">
                  II · Moroccan Soul
                </span>
                <h3 className="font-display text-3xl">Spatial Heritage Over Cliché</h3>
                <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
                  Arches, riad shadows, Fez cedarwood, and Sahara horizons reimagined as pure
                  sculptural geometry rather than ornamental excess.
                </p>
              </div>
              <div className="space-y-3 border-t border-gold-champagne/40 pt-5">
                <span className="text-[10px] uppercase tracking-[0.26em] text-gold-champagne">
                  III · Narrative Objects
                </span>
                <h3 className="font-display text-3xl">Distinct Bottle Universes</h3>
                <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
                  Each fragrance receives an individual glass silhouette, colour temperature, and
                  dedicated digital atmosphere.
                </p>
              </div>
            </div>

            <div className="mt-14 flex flex-wrap gap-4">
              <LuxuryButton to="/collection" variant="ghost-gold">
                <span>Explore the Trilogy</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </LuxuryButton>
              <LuxuryButton to="/heritage" variant="outline-light">
                <span>Moroccan Heritage</span>
              </LuxuryButton>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
