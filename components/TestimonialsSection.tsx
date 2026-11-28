'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, EditorialTag } from './UI';
import { usePortfolio } from '@/lib/portfolio-store';

export const TestimonialsSection: React.FC = () => {
  const { locale, services, testimonials, submitPublicTestimonial } = usePortfolio();

  const [formState, setFormState] = useState({
    name: '',
    content: '',
    company: '',
    profileUrl: '',
  });
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const approvedTestimonials = testimonials.filter(
    (t) => !t.archived && (t.status === 'approved' || !t.status)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.content.trim()) return;

    submitPublicTestimonial({
      name: formState.name,
      content: formState.content,
      company: formState.company,
      profileUrl: formState.profileUrl,
    });

    setFormState({ name: '', content: '', company: '', profileUrl: '' });
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 5000);
  };

  return (
    <section id="services" className="py-12">
      <div className="max-w-[1296px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Services Header & 3 Cards matching Figma #3:327 - #3:337 */}
        <div className="mb-12">
          <h2 className="text-[28px] font-bold text-editorial-ink dark:text-editorial-bg leading-tight">
            {locale === 'fr' ? 'Services & témoignages' : 'Services & testimonials'}
          </h2>
          <p className="text-[13px] text-editorial-muted dark:text-editorial-muted-dark mt-1.5">
            {locale === 'fr'
              ? 'Présentation des services et retours publiés après validation manuelle.'
              : 'Service offerings and client/peer feedback published after manual review.'}
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-6">
            {services.map((srv, idx) => (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.06 }}
              >
                <Card className="h-full min-h-[135px] flex flex-col justify-between">
                  <div>
                    <h3 className="text-[15px] font-bold text-editorial-ink dark:text-editorial-bg mb-2">
                      {locale === 'fr' ? srv.titleFr : srv.titleEn}
                    </h3>
                    <p className="text-[12px] text-editorial-muted dark:text-editorial-muted-dark leading-relaxed">
                      {locale === 'fr' ? srv.descriptionFr : srv.descriptionEn}
                    </p>
                  </div>
                  {srv.tags && srv.tags.length > 0 && (
                    <div className="pt-3 flex flex-wrap gap-1.5">
                      {srv.tags.map((tag) => (
                        <EditorialTag key={tag}>{tag}</EditorialTag>
                      ))}
                    </div>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Testimonials & Submission Form matching Figma #3:338 - #3:346 */}
        <div id="testimonials" className="pt-4">
          <h3 className="text-[24px] font-bold text-editorial-ink dark:text-editorial-bg mb-5">
            {locale === 'fr' ? 'Témoignages' : 'Testimonials'}
          </h3>

          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-6 items-start">
            {/* Left: Approved Testimonials List */}
            <div className="space-y-4">
              <div className="rounded-[10px] bg-editorial-bg dark:bg-editorial-panel border border-editorial-stroke dark:border-white/10 p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[13px] font-bold text-editorial-ink dark:text-editorial-bg">
                    {locale === 'fr' ? 'Avis publiés' : 'Published reviews'} (
                    {approvedTestimonials.length})
                  </span>
                  <span className="text-[10px] font-semibold text-editorial-accent dark:text-editorial-mint">
                    {locale === 'fr' ? 'Vérifiés & approuvés' : 'Verified & approved'}
                  </span>
                </div>
                <p className="text-[11px] text-editorial-muted dark:text-editorial-muted-dark">
                  {locale === 'fr'
                    ? "Les témoignages réels ne sont affichés qu'après approbation par l'administrateur."
                    : 'Submitted testimonials are only displayed after administrator approval.'}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {approvedTestimonials.map((item) => (
                  <Card key={String(item.id)} className="flex flex-col justify-between h-full">
                    <p className="text-[12px] text-editorial-ink dark:text-editorial-bg leading-relaxed mb-4">
                      &ldquo;{item.content || item.text}&rdquo;
                    </p>
                    <div className="pt-3 border-t border-editorial-stroke/60 dark:border-white/10 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-[12px] font-bold text-editorial-ink dark:text-editorial-bg">
                          {item.name || item.author}
                        </p>
                        <p className="text-[11px] text-editorial-muted dark:text-editorial-muted-dark">
                          {item.role || item.company}
                        </p>
                      </div>
                      {item.profileUrl && (
                        <a
                          href={item.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] text-editorial-accent dark:text-editorial-mint hover:underline"
                        >
                          Profil ↗
                        </a>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Right: Recommendation Submission Form (#3:342 "Recommander Mike") */}
            <div className="rounded-[12px] bg-editorial-paper dark:bg-editorial-panel border border-editorial-stroke dark:border-white/15 p-6">
              <h4 className="text-[17px] font-bold text-editorial-ink dark:text-editorial-bg mb-1">
                {locale === 'fr' ? 'Recommander Mike' : 'Recommend Mike'}
              </h4>
              <p className="text-[11px] text-editorial-muted dark:text-editorial-muted-dark mb-4">
                {locale === 'fr'
                  ? 'Nom · Commentaire · Entreprise (facultative) · Profil (facultatif)'
                  : 'Name · Comment · Role / Company (optional) · Profile link (optional)'}
              </p>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-editorial-ink dark:text-editorial-bg mb-1">
                      {locale === 'fr' ? 'Votre nom *' : 'Your name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder={locale === 'fr' ? 'Ex: Sarah Mensah' : 'e.g., Sarah Mensah'}
                      className="w-full h-[38px] px-3 rounded-[8px] bg-editorial-bg dark:bg-editorial-dark border border-editorial-stroke dark:border-white/15 text-[12px] text-editorial-ink dark:text-editorial-bg"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-editorial-ink dark:text-editorial-bg mb-1">
                      {locale === 'fr' ? 'Rôle / Entreprise (facultatif)' : 'Role / Company (optional)'}
                    </label>
                    <input
                      type="text"
                      value={formState.company}
                      onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                      placeholder={locale === 'fr' ? 'Ex: Blockchain Engineer' : 'e.g., Blockchain Engineer'}
                      className="w-full h-[38px] px-3 rounded-[8px] bg-editorial-bg dark:bg-editorial-dark border border-editorial-stroke dark:border-white/15 text-[12px] text-editorial-ink dark:text-editorial-bg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-editorial-ink dark:text-editorial-bg mb-1">
                    {locale === 'fr' ? 'Lien profil LinkedIn / Site (facultatif)' : 'Profile link (optional)'}
                  </label>
                  <input
                    type="url"
                    value={formState.profileUrl}
                    onChange={(e) => setFormState({ ...formState, profileUrl: e.target.value })}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full h-[38px] px-3 rounded-[8px] bg-editorial-bg dark:bg-editorial-dark border border-editorial-stroke dark:border-white/15 text-[12px] text-editorial-ink dark:text-editorial-bg"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-editorial-ink dark:text-editorial-bg mb-1">
                    {locale === 'fr' ? 'Votre commentaire *' : 'Your testimonial *'}
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={formState.content}
                    onChange={(e) => setFormState({ ...formState, content: e.target.value })}
                    placeholder={
                      locale === 'fr'
                        ? 'Partagez votre expérience de collaboration...'
                        : 'Share your collaboration experience...'
                    }
                    className="w-full p-3 rounded-[8px] bg-editorial-bg dark:bg-editorial-dark border border-editorial-stroke dark:border-white/15 text-[12px] text-editorial-ink dark:text-editorial-bg resize-none"
                  />
                </div>

                <div className="pt-1 flex items-center justify-between gap-3 flex-wrap">
                  <button
                    type="submit"
                    className="h-[40px] px-5 rounded-[8px] bg-editorial-ink text-editorial-bg dark:bg-editorial-mint dark:text-editorial-dark text-[11px] font-medium hover:opacity-90 transition-opacity"
                  >
                    {locale === 'fr' ? 'Envoyer pour validation' : 'Submit for review'}
                  </button>

                  {submittedNotice && (
                    <span className="text-[11px] font-medium text-emerald-700 dark:text-editorial-mint">
                      {locale === 'fr'
                        ? 'Merci ! Votre avis est enregistré en attente de validation.'
                        : 'Thank you! Your review has been submitted for approval.'}
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
