import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react';
import { FRAGRANCES, getFragranceBySlug } from '../data/fragrances';
import { AllocationFormat, useAtelier } from '../context/AtelierContext';
import { PerfumeScene3D } from '../components/three/PerfumeScene3D';
import { ArchFrame } from '../components/design-system/ArchFrame';
import { MoroccanSeparator } from '../components/design-system/MoroccanSeparator';
import { LuxuryButton } from '../components/design-system/LuxuryButton';
import { Reveal } from '../components/design-system/Reveal';

export const FragranceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const fragrance = getFragranceBySlug(slug);
  const { addItem } = useAtelier();

  const [selectedFormat, setSelectedFormat] = useState<AllocationFormat>('flacon-100ml');
  const [addedFeedback, setAddedFeedback] = useState(false);

  if (!fragrance) {
    return <Navigate to="/collection" replace />;
  }

  const relatedFragrances = FRAGRANCES.filter((f) => f.id !== fragrance.id);

  const handleAddToCoffret = () => {
    addItem(fragrance.id, selectedFormat);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  return (
    <div
      className="min-h-screen transition-colors duration-700"
      style={{
        backgroundColor: fragrance.theme.pageBg,
        color: fragrance.theme.textPrimary,
      }}
    >
      {/* =====================================================================
          1–3. FRAGRANCE NAME, STORY TITLE & CINEMATIC INTRODUCTION
         ===================================================================== */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden">
        {/* Atmospheric universe backdrop */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={fragrance.image}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover opacity-25 scale-105 blur-[2px]"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, ${fragrance.theme.pageBg}CC 0%, ${fragrance.theme.pageBg}E6 55%, ${fragrance.theme.pageBg} 100%)`,
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <Link
            to="/collection"
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] opacity-70 hover:opacity-100 transition-opacity mb-10"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to The Collection</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-7">
              <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em]">
                <span style={{ color: fragrance.theme.accentSoftHex }}>
                  Universe {fragrance.number}
                </span>
                <span className="opacity-35">·</span>
                <span style={{ color: fragrance.theme.accentHex }}>
                  {fragrance.colorIdentityName}
                </span>
              </div>

              <div>
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-normal tracking-wide leading-[1.02]">
                  {fragrance.name}
                </h1>
                <p
                  className="font-display italic text-2xl sm:text-3xl mt-3"
                  style={{ color: fragrance.theme.accentHex }}
                >
                  {fragrance.storyTitle}
                </p>
              </div>

              <p
                className="text-base sm:text-lg leading-relaxed max-w-xl"
                style={{ color: fragrance.theme.textSecondary }}
              >
                {fragrance.cinematicIntro}
              </p>

              <div className="space-y-4 text-sm leading-relaxed opacity-85 max-w-xl">
                {fragrance.narrativeParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {/* Format & Private Coffret Selection */}
              <div
                className="pt-6 border-t space-y-4 max-w-lg"
                style={{ borderColor: 'rgba(255,255,255,0.12)' }}
              >
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em]">
                  <span style={{ color: fragrance.theme.accentSoftHex }}>
                    Sample Allocation Selection
                  </span>
                  <span className="opacity-70">{fragrance.concentration}</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedFormat('flacon-100ml')}
                    className={`p-3.5 text-left border transition-all ${
                      selectedFormat === 'flacon-100ml'
                        ? 'border-gold-champagne bg-gold-champagne/15'
                        : 'border-white/15 hover:border-white/35'
                    }`}
                  >
                    <span className="block text-[10px] uppercase tracking-[0.2em] opacity-75">
                      {fragrance.volumeMl} ml Sculpted Flacon
                    </span>
                    <span className="mt-1 block font-display text-lg">
                      {fragrance.samplePriceMad.toLocaleString()} MAD
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedFormat('discovery-vial-10ml')}
                    className={`p-3.5 text-left border transition-all ${
                      selectedFormat === 'discovery-vial-10ml'
                        ? 'border-gold-champagne bg-gold-champagne/15'
                        : 'border-white/15 hover:border-white/35'
                    }`}
                  >
                    <span className="block text-[10px] uppercase tracking-[0.2em] opacity-75">
                      10 ml Discovery Study
                    </span>
                    <span className="mt-1 block font-display text-lg">
                      {Math.round(fragrance.samplePriceMad * 0.18).toLocaleString()} MAD
                    </span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <LuxuryButton
                    onClick={handleAddToCoffret}
                    variant="ghost-gold"
                    className="w-full sm:w-auto"
                  >
                    {addedFeedback ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Discovery Coffret</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Add to Discovery Coffret</span>
                      </>
                    )}
                  </LuxuryButton>
                  <span className="text-[11px] opacity-60">
                    Conceptual preview · No online payment
                  </span>
                </div>
              </div>
            </div>

            {/* Atmospheric Photography inside Moroccan Arch */}
            <div className="lg:col-span-6">
              <ArchFrame borderTone="gold" variant="pointed" className="max-w-lg mx-auto">
                <div className="aspect-[3/4] overflow-hidden relative">
                  <img
                    src={fragrance.image}
                    alt={fragrance.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </ArchFrame>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4 & 5. LARGE 3D PRODUCT PRESENTATION & BOTTLE DETAILS
         ===================================================================== */}
      <section
        className="py-20 lg:py-28 border-y"
        style={{
          backgroundColor: fragrance.theme.surfaceBg,
          borderColor: 'rgba(200,169,110,0.18)',
        }}
      >
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <div
                  className="p-4 sm:p-6 border"
                  style={{
                    borderColor: 'rgba(200,169,110,0.22)',
                    backgroundColor: fragrance.theme.pageBg,
                  }}
                >
                  <PerfumeScene3D
                    fragrance={fragrance}
                    heightClass="h-[420px] sm:h-[520px]"
                    enableZoom={true}
                    showStudioControls={true}
                    showHotspots={true}
                    ambientTone="dark"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-8">
                <div>
                  <p
                    className="text-[10px] uppercase tracking-[0.3em]"
                    style={{ color: fragrance.theme.accentSoftHex }}
                  >
                    Sculptural Object Study
                  </p>
                  <h2 className="font-display text-4xl sm:text-5xl mt-2">
                    {fragrance.bottleName}
                  </h2>
                  <p
                    className="text-sm mt-3 leading-relaxed"
                    style={{ color: fragrance.theme.textSecondary }}
                  >
                    Rotate the flacon in 3D space or click the golden pins to inspect its glass
                    proportions, architectural relief, and cap craftsmanship.
                  </p>
                </div>

                {/* Color Identity Swatch */}
                <div
                  className="p-5 border flex items-start gap-4"
                  style={{ borderColor: 'rgba(255,255,255,0.12)' }}
                >
                  <span
                    className="w-10 h-10 shrink-0 border border-white/25"
                    style={{ backgroundColor: fragrance.glassTintHex }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-gold-champagne">
                      Chromatic Identity · {fragrance.colorIdentityName}
                    </p>
                    <p className="text-xs leading-relaxed opacity-80 mt-1">
                      {fragrance.colorIdentityDescription}
                    </p>
                  </div>
                </div>

                {/* Bottle Architectural Specifications */}
                <div className="space-y-3">
                  <h3 className="text-[10px] uppercase tracking-[0.28em] opacity-65">
                    Architectural Details
                  </h3>
                  <ul className="space-y-3">
                    {fragrance.bottleDirection.map((detail, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm leading-relaxed opacity-90"
                      >
                        <span
                          className="font-display italic text-base shrink-0"
                          style={{ color: fragrance.theme.accentSoftHex }}
                        >
                          0{idx + 1}
                        </span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-[11px] opacity-55 leading-relaxed border-t border-white/10 pt-4">
                  3D Architecture Note: Rendered in real-time Three.js with optical glass
                  transmission. This component supports drop-in replacement with studio-exported{' '}
                  <code className="text-gold-pale">.glb</code> models via{' '}
                  <code className="text-gold-pale">glbModelUrl</code>.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          6. ARTISTIC INSPIRATION
         ===================================================================== */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p
                className="text-[10px] uppercase tracking-[0.3em]"
                style={{ color: fragrance.theme.accentSoftHex }}
              >
                Artistic Inspiration
              </p>
              <h2 className="font-display text-4xl sm:text-5xl mt-2">
                Anatomy of an Imaginary World
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Place', value: fragrance.artisticInspiration.place },
                { label: 'Light', value: fragrance.artisticInspiration.light },
                { label: 'Architecture', value: fragrance.artisticInspiration.architecture },
                { label: 'Emotion', value: fragrance.artisticInspiration.emotion },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-6 border"
                  style={{
                    borderColor: 'rgba(200,169,110,0.22)',
                    backgroundColor: fragrance.theme.surfaceBg,
                  }}
                >
                  <p className="text-[10px] uppercase tracking-[0.28em] text-gold-champagne">
                    {item.label}
                  </p>
                  <p className="mt-3 font-display text-xl leading-snug">{item.value}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          7. FRAGRANCE NOTES SECTION (EDITABLE PRE-LAUNCH ARCHITECTURE)
         ===================================================================== */}
      <section
        className="py-20 lg:py-28 border-y"
        style={{
          backgroundColor: fragrance.theme.surfaceBg,
          borderColor: 'rgba(200,169,110,0.18)',
        }}
      >
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p
                  className="text-[10px] uppercase tracking-[0.3em]"
                  style={{ color: fragrance.theme.accentSoftHex }}
                >
                  Olfactory Architecture
                </p>
                <h2 className="font-display text-4xl sm:text-5xl mt-2">
                  Fragrance Notes Dossier
                </h2>
                <p
                  className="text-sm mt-3 leading-relaxed"
                  style={{ color: fragrance.theme.textSecondary }}
                >
                  Formulation ingredients are intentionally left open prior to final laboratory
                  lock. Below is the poetic olfactory structure curated for future ingredient
                  publication.
                </p>
              </div>
              <span className="inline-block px-3.5 py-1.5 border border-gold-champagne/40 text-[10px] uppercase tracking-[0.22em] text-gold-pale shrink-0">
                Atelier Slots · Editable
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {fragrance.notesArchitecture.map((slot, idx) => (
                <div
                  key={slot.tier}
                  className="p-7 border flex flex-col justify-between space-y-6"
                  style={{
                    borderColor: 'rgba(255,255,255,0.12)',
                    backgroundColor: fragrance.theme.pageBg,
                  }}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em]">
                      <span className="text-gold-champagne">Tier 0{idx + 1}</span>
                      <span className="opacity-55">{slot.status}</span>
                    </div>
                    <h3 className="font-display text-3xl">{slot.tier}</h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: fragrance.theme.textSecondary }}
                    >
                      {slot.poeticDirection}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    {slot.finalizedNotes.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {slot.finalizedNotes.map((n) => (
                          <span
                            key={n}
                            className="px-2.5 py-1 text-xs border border-gold-champagne/30"
                          >
                            {n}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[11px] italic opacity-55">
                        Awaiting finalized raw material lock in{' '}
                        <code className="not-italic text-gold-pale/80">fragrances.ts</code>
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          8. PACKAGING PRESENTATION
         ===================================================================== */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="p-3 border border-gold-champagne/30">
                  <img
                    src="/images/signature-coffret.jpg"
                    alt="LILÉORA warm ivory linen coffret with midnight indigo raw silk cradle"
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-6 space-y-5">
                <p
                  className="text-[10px] uppercase tracking-[0.3em]"
                  style={{ color: fragrance.theme.accentSoftHex }}
                >
                  Unboxing & Presentation
                </p>
                <h2 className="font-display text-4xl sm:text-5xl">
                  The Ceremonial Coffret
                </h2>
                <p
                  className="text-sm sm:text-base leading-relaxed"
                  style={{ color: fragrance.theme.textSecondary }}
                >
                  {fragrance.packagingPresentation}
                </p>
                <p className="text-xs opacity-65 leading-relaxed">
                  Designed without superfluous plastics, the rigid outer architecture protects the
                  heavy crystal flacon inside a tailored silk recess while echoing the proportions
                  of a Moroccan courtyard doorway.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          9. RELATED COLLECTION NAVIGATION
         ===================================================================== */}
      <section
        className="py-20 lg:py-24 border-t"
        style={{
          backgroundColor: fragrance.theme.surfaceBg,
          borderColor: 'rgba(200,169,110,0.2)',
        }}
      >
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <MoroccanSeparator tone="gold" className="mb-14" />

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold-champagne">
                Continue the Journey
              </p>
              <h2 className="font-display text-3xl sm:text-4xl mt-2">
                Other Worlds of LILÉORA
              </h2>
            </div>
            <Link
              to="/collection"
              className="text-xs uppercase tracking-[0.22em] text-gold-pale hover:underline"
            >
              View Full Trilogy
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedFragrances.map((other) => (
              <Link
                key={other.id}
                to={`/fragrance/${other.slug}`}
                className="group relative overflow-hidden border border-gold-champagne/25 p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center transition-all hover:border-gold-champagne/70"
                style={{ backgroundColor: other.theme.pageBg }}
              >
                <div className="w-28 h-36 shrink-0 overflow-hidden arch-frame-subtle border border-gold-champagne/30">
                  <img
                    src={other.image}
                    alt={other.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex-1 space-y-2 text-center sm:text-left">
                  <p
                    className="text-[9.5px] uppercase tracking-[0.26em]"
                    style={{ color: other.theme.accentSoftHex }}
                  >
                    Universe {other.number} · {other.colorIdentityName}
                  </p>
                  <h3 className="font-display text-3xl text-ivory">{other.name}</h3>
                  <p className="font-display italic text-lg opacity-80">{other.storyTitle}</p>
                  <span className="inline-flex items-center gap-2 pt-2 text-[10px] uppercase tracking-[0.22em] text-gold-champagne">
                    <span>Enter Universe</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
