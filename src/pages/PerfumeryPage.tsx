import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FRAGRANCES } from '../data/fragrances';
import { PERFUMERY_PRINCIPLES } from '../data/maison';
import { MoroccanSeparator } from '../components/design-system/MoroccanSeparator';
import { LuxuryButton } from '../components/design-system/LuxuryButton';
import { Reveal } from '../components/design-system/Reveal';

export const PerfumeryPage: React.FC = () => {
  return (
    <div className="bg-ivory text-charcoal-ink pt-28">
      <section className="pb-16 lg:pb-24">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold-antique">
                The Art of Perfumery
              </p>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-indigo-royal leading-[1.03]">
                Olfactory Worlds Built with Patient Precision
              </h1>
              <p className="text-base text-charcoal-muted leading-relaxed">
                Rather than inventing generic marketing pyramids, LILÉORA constructs each perfume
                from an emotional scene—allowing the final raw materials to be curated and
                published cleanly as each formulation reaches maturity.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="p-3 border border-gold-champagne/35 bg-ivory-soft">
                <img
                  src="/images/perfumery-atelier.jpg"
                  alt="Travertine perfumer's organ with glass flacons, lilac blossom, dried iris root, and brass weights"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-ivory-soft border-y border-charcoal-ink/10">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PERFUMERY_PRINCIPLES.map((p) => (
              <Reveal key={p.number}>
                <div className="p-7 bg-ivory border border-charcoal-ink/10 space-y-3 h-full">
                  <span className="font-display text-3xl text-gold-antique">{p.number}</span>
                  <h2 className="font-display text-3xl text-indigo-royal">{p.title}</h2>
                  <p className="text-sm text-charcoal-muted leading-relaxed">{p.description}</p>
                  <p className="pt-3 text-[10px] uppercase tracking-[0.22em] text-lilac-dust">
                    {p.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Modular Note Architecture Across the Trilogy */}
      <section className="py-24">
        <div className="max-w-[1300px] mx-auto px-6 sm:px-8 lg:px-12 space-y-12">
          <Reveal>
            <div className="max-w-2xl space-y-3">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold-antique">
                Modular Formulation Dossier
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-indigo-royal">
                Open Note Chambers by Creation
              </h2>
              <p className="text-sm text-charcoal-muted leading-relaxed">
                Each creation’s olfactory structure is data-driven in{' '}
                <code className="text-indigo-royal">src/data/fragrances.ts</code> so finalized
                notes, concentrations, and botanical origins integrate seamlessly without altering
                the interface.
              </p>
            </div>
          </Reveal>

          <MoroccanSeparator tone="gold" />

          <div className="space-y-8">
            {FRAGRANCES.map((f) => (
              <Reveal key={f.id}>
                <div className="p-6 sm:p-8 border border-charcoal-ink/12 bg-ivory-soft">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-charcoal-ink/10">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.24em] text-gold-antique">
                        {f.number} · {f.colorIdentityName}
                      </span>
                      <h3 className="font-display text-3xl text-indigo-royal mt-1">{f.name}</h3>
                    </div>
                    <Link
                      to={`/fragrance/${f.slug}`}
                      className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.22em] text-indigo-royal hover:text-gold-antique transition-colors"
                    >
                      <span>Open Fragrance Universe</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
                    {f.notesArchitecture.map((slot) => (
                      <div key={slot.tier} className="space-y-2">
                        <p className="text-[10px] uppercase tracking-[0.22em] text-lilac-dust">
                          {slot.tier}
                        </p>
                        <p className="text-xs text-charcoal-muted leading-relaxed">
                          {slot.poeticDirection}
                        </p>
                        <p className="text-[11px] italic text-indigo-royal/65">
                          {slot.finalizedNotes.length > 0
                            ? slot.finalizedNotes.join(' · ')
                            : 'Finalized ingredients pending lock'}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="pt-4">
            <LuxuryButton to="/contact" variant="primary">
              <span>Inquire with the Maison</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </LuxuryButton>
          </div>
        </div>
      </section>
    </div>
  );
};
