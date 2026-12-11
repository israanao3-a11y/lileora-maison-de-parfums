import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { FRAGRANCES } from '../data/fragrances';
import { MAISON_SAMPLE_INFO } from '../data/maison';
import { LileoraEmblem } from '../components/brand/LileoraMark';
import { LuxuryButton } from '../components/design-system/LuxuryButton';
import { Reveal } from '../components/design-system/Reveal';

interface FormValues {
  fullName: string;
  email: string;
  subject: string;
  universeInterest: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  message?: string;
}

export const ContactPage: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    subject: 'Private Collection Preview',
    universeInterest: 'The Lost Garden',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.fullName.trim().length < 2) {
      next.fullName = 'Please provide your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.message.trim().length < 15) {
      next.message = 'Please share a brief note of at least 15 characters.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setValues({
      fullName: '',
      email: '',
      subject: 'Private Collection Preview',
      universeInterest: 'The Lost Garden',
      message: '',
    });
    setErrors({});
  };

  return (
    <div className="bg-ivory text-charcoal-ink pt-28 pb-24">
      <div className="max-w-[1300px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold-antique">
                Contact & Concierge
              </p>
              <h1 className="font-display text-5xl sm:text-6xl text-indigo-royal leading-[1.03]">
                Enter Into Dialogue with LILÉORA
              </h1>
              <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
                Whether inquiring about future private salon previews, editorial collaborations, or
                discovery coffrets, our concierge welcomes your message.
              </p>
            </div>

            <div className="p-6 bg-ivory-soft border border-gold-champagne/30 space-y-5">
              <div className="flex items-center gap-3">
                <LileoraEmblem size={28} tone="dark" />
                <span className="text-[10px] uppercase tracking-[0.26em] text-indigo-royal">
                  Sample Maison Coordinates
                </span>
              </div>
              <dl className="space-y-3 text-xs">
                <div>
                  <dt className="uppercase tracking-[0.18em] text-charcoal-muted">Salon Concept</dt>
                  <dd className="text-indigo-royal mt-0.5">{MAISON_SAMPLE_INFO.salonAddress}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.18em] text-charcoal-muted">Concierge Email</dt>
                  <dd className="text-indigo-royal mt-0.5">{MAISON_SAMPLE_INFO.atelierEmail}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.18em] text-charcoal-muted">Appointments</dt>
                  <dd className="text-indigo-royal mt-0.5">{MAISON_SAMPLE_INFO.hours}</dd>
                </div>
              </dl>
              <p className="text-[11px] text-charcoal-muted leading-relaxed pt-3 border-t border-charcoal-ink/10">
                {MAISON_SAMPLE_INFO.statusNotice}
              </p>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="p-7 sm:p-10 bg-white border border-charcoal-ink/12 shadow-[0_24px_60px_-28px_rgba(35,31,66,0.12)]">
                {submitted ? (
                  <div className="py-12 text-center space-y-5">
                    <CheckCircle2 className="w-11 h-11 text-emerald-moroccan mx-auto stroke-[1.25]" />
                    <h2 className="font-display text-4xl text-indigo-royal">
                      Correspondence Composed
                    </h2>
                    <p className="text-sm text-charcoal-muted max-w-md mx-auto leading-relaxed">
                      Thank you, <span className="text-indigo-royal font-medium">{values.fullName}</span>.
                      Your inquiry regarding <em>{values.universeInterest}</em> ({values.subject})
                      has been validated in this preview environment.
                    </p>
                    <p className="text-xs text-charcoal-muted/80 max-w-md mx-auto">
                      Note: Because LILÉORA is currently a pre-launch conceptual showcase, no live
                      external email was dispatched.
                    </p>
                    <div className="pt-3">
                      <LuxuryButton onClick={handleReset} variant="secondary">
                        Compose Another Note
                      </LuxuryButton>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                    <div className="border-b border-charcoal-ink/10 pb-4">
                      <h2 className="font-display text-3xl text-indigo-royal">
                        Private Correspondence
                      </h2>
                      <p className="text-xs text-charcoal-muted mt-1">
                        Fields marked with * are required.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[10px] uppercase tracking-[0.22em] text-indigo-royal mb-2"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={values.fullName}
                          onChange={(e) => setValues({ ...values, fullName: e.target.value })}
                          placeholder="Salma Benjelloun"
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'error-name' : undefined}
                          className="w-full px-4 py-3 bg-ivory/60 border border-charcoal-ink/20 text-sm text-charcoal-ink focus:bg-white transition-colors"
                        />
                        {errors.fullName && (
                          <p id="error-name" role="alert" className="mt-1.5 text-xs text-amber-desert">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[10px] uppercase tracking-[0.22em] text-indigo-royal mb-2"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={values.email}
                          onChange={(e) => setValues({ ...values, email: e.target.value })}
                          placeholder="name@domain.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'error-email' : undefined}
                          className="w-full px-4 py-3 bg-ivory/60 border border-charcoal-ink/20 text-sm text-charcoal-ink focus:bg-white transition-colors"
                        />
                        {errors.email && (
                          <p id="error-email" role="alert" className="mt-1.5 text-xs text-amber-desert">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block text-[10px] uppercase tracking-[0.22em] text-indigo-royal mb-2"
                        >
                          Inquiry Nature
                        </label>
                        <select
                          id="contact-subject"
                          value={values.subject}
                          onChange={(e) => setValues({ ...values, subject: e.target.value })}
                          className="w-full px-4 py-3 bg-ivory/60 border border-charcoal-ink/20 text-sm text-charcoal-ink"
                        >
                          <option>Private Collection Preview</option>
                          <option>Editorial & Press Dossier</option>
                          <option>Boutique / Galerie Partnership</option>
                          <option>General Maison Correspondence</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-universe"
                          className="block text-[10px] uppercase tracking-[0.22em] text-indigo-royal mb-2"
                        >
                          Fragrance Universe
                        </label>
                        <select
                          id="contact-universe"
                          value={values.universeInterest}
                          onChange={(e) =>
                            setValues({ ...values, universeInterest: e.target.value })
                          }
                          className="w-full px-4 py-3 bg-ivory/60 border border-charcoal-ink/20 text-sm text-charcoal-ink"
                        >
                          {FRAGRANCES.map((f) => (
                            <option key={f.id} value={f.name}>
                              {f.name} ({f.colorIdentityName})
                            </option>
                          ))}
                          <option value="Full Discovery Trilogy">Full Discovery Trilogy</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[10px] uppercase tracking-[0.22em] text-indigo-royal mb-2"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={values.message}
                        onChange={(e) => setValues({ ...values, message: e.target.value })}
                        placeholder="Share your interest in LILÉORA or request a future preview dossier..."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'error-message' : undefined}
                        className="w-full px-4 py-3 bg-ivory/60 border border-charcoal-ink/20 text-sm text-charcoal-ink focus:bg-white transition-colors"
                      />
                      {errors.message && (
                        <p id="error-message" role="alert" className="mt-1.5 text-xs text-amber-desert">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <LuxuryButton type="submit" variant="primary" className="w-full sm:w-auto">
                      Send Correspondence
                    </LuxuryButton>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
};
