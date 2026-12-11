import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HERITAGE_PILLARS } from '../data/maison';
import { ArchFrame } from '../components/design-system/ArchFrame';
import { MoroccanSeparator } from '../components/design-system/MoroccanSeparator';
import { LuxuryButton } from '../components/design-system/LuxuryButton';
import { Reveal } from '../components/design-system/Reveal';

const CRAFT_ELEMENTS = [
  {
    title: 'Hand-Carved Moroccan Plaster (Gebs)',
    detail:
      'Intricate geometric rhythm rendered in monochrome warm ivory so light and shadow—not loud colour—create architectural depth.',
  },
  {
    title: 'Fez Carved Cedarwood Portals',
    detail:
      'Monumental doors that shield serene inner courtyards, inspiring the solemn silhouette and protective poise of Midnight in Fez.',
  },
  {
    title: 'Subtle Zellige Geometry',
    detail:
      'Distilled into hairline grid proportions, octagonal cap seals, and quiet 8-point medallion symmetry across the LILÉORA design system.',
  },
  {
    title: 'Traditional Brass Craftsmanship',
    detail:
      'Brushed champagne and antique gold trims echo pierced Fez lanterns—casting warm metallic punctuation against indigo and stone.',
  },
];

export const HeritagePage: React.FC = () => {
  return (
    <div className="bg-ivory text-charcoal-ink pt-28">
      <section className="pb-16 lg:pb-24">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold-antique">
                Moroccan Heritage
              </p>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-indigo-royal leading-[1.03]">
                Modern Moroccan Royal Luxury Meets Editorial Restraint
              </h1>
              <p className="text-base text-charcoal-muted leading-relaxed">
                Moroccan heritage at LILÉORA is never treated as folklore or decorative excess.
                Instead, it serves as a disciplined architectural grammar—proportion, threshold,
                material honesty, and the poetry of light moving across stone.
              </p>
            </div>
            <div className="lg:col-span-6">
              <ArchFrame borderTone="gold" variant="pointed" className="max-w-md mx-auto">
                <img
                  src="/images/heritage-craft.jpg"
                  alt="Moroccan carved plaster, brushed champagne brass reveal, and matte ivory-indigo zellige"
                  className="w-full aspect-[3/4] object-cover"
                />
              </ArchFrame>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-ivory-soft border-y border-charcoal-ink/10">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {HERITAGE_PILLARS.map((p) => (
                <div key={p.id} className="p-7 bg-ivory border border-gold-champagne/25 space-y-4">
                  <span className="font-display italic text-2xl text-gold-antique">{p.roman}</span>
                  <h2 className="font-display text-3xl text-indigo-royal">{p.title}</h2>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-lilac-dust">
                    {p.subtitle}
                  </p>
                  <p className="text-sm text-charcoal-muted leading-relaxed">{p.description}</p>
                  <p className="pt-3 border-t border-charcoal-ink/10 text-[11px] text-indigo-royal/80 italic">
                    Design Translation: {p.architecturalNote}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-indigo-royal text-ivory">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12 space-y-12">
          <Reveal>
            <div className="max-w-2xl space-y-3">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold-champagne">
                Materials & Craftsmanship
              </p>
              <h2 className="font-display text-4xl sm:text-5xl">
                Four Disciplines Translated into Form
              </h2>
            </div>
          </Reveal>

          <MoroccanSeparator tone="gold" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CRAFT_ELEMENTS.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <div className="p-7 border border-ivory/15 bg-white/[0.03] space-y-3">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-lilac-soft">
                    Discipline 0{i + 1}
                  </span>
                  <h3 className="font-display text-3xl text-ivory">{item.title}</h3>
                  <p className="text-sm text-ivory/75 leading-relaxed">{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="pt-4">
            <LuxuryButton to="/perfumery" variant="ghost-gold">
              <span>Explore The Art of Perfumery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </LuxuryButton>
          </div>
        </div>
      </section>
    </div>
  );
};
