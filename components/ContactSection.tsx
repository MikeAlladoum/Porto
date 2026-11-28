'use client';

import React, { useState } from 'react';
import { usePortfolio } from '@/lib/portfolio-store';

export const ContactSection: React.FC = () => {
  const { locale, faqs, settings, submitContactMessage } = usePortfolio();
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id || 'faq-1');
  const [showContactForm, setShowContactForm] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitContactMessage(formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3500);
  };

  const whatsappNumber = (settings.whatsapp || '+22892361187').replace(/[^0-9]/g, '');

  return (
    <section id="faq" className="py-10">
      <div className="max-w-[1296px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Row: FAQ Accordion (Left) + Contact Summary & Form (Right) matching Figma #3:347 - #3:360 */}
        <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-8 items-start">
          {/* FAQ Accordion */}
          <div>
            <h3 className="text-[24px] font-bold text-editorial-ink dark:text-editorial-bg mb-4">
              FAQ
            </h3>
            <div className="space-y-3">
              {faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const question = locale === 'fr' ? faq.questionFr : faq.questionEn;
                const answer = locale === 'fr' ? faq.answerFr : faq.answerEn;

                return (
                  <div
                    key={faq.id}
                    className="rounded-[8px] bg-editorial-bg dark:bg-editorial-panel border border-editorial-stroke dark:border-white/15 overflow-hidden transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full min-h-[52px] px-5 py-3.5 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="text-[12px] sm:text-[13px] font-medium text-editorial-ink dark:text-editorial-bg">
                        {question}
                      </span>
                      <span className="text-[18px] font-bold text-editorial-accent dark:text-editorial-mint leading-none select-none">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-1 border-t border-editorial-stroke/50 dark:border-white/10 text-[12px] text-editorial-muted dark:text-editorial-muted-dark leading-relaxed">
                        {answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Direct Contact Panel */}
          <div id="contact" className="rounded-[12px] bg-editorial-bg dark:bg-editorial-panel border border-editorial-stroke dark:border-white/15 p-6">
            <h3 className="text-[24px] font-bold text-editorial-ink dark:text-editorial-bg mb-2">
              Contact
            </h3>
            <p className="text-[12px] text-editorial-muted dark:text-editorial-muted-dark mb-4">
              {locale === 'fr'
                ? 'Email professionnel · GitHub · LinkedIn · WhatsApp · Formulaire de contact'
                : 'Professional email · GitHub · LinkedIn · WhatsApp · Contact form'}
            </p>

            <div className="space-y-2 text-[12px] mb-5">
              <div className="flex items-center justify-between py-1.5 border-b border-editorial-stroke/60 dark:border-white/10">
                <span className="text-editorial-muted dark:text-editorial-muted-dark">
                  {locale === 'fr' ? 'Localisation' : 'Location'}
                </span>
                <span className="font-semibold text-editorial-ink dark:text-editorial-bg">
                  {locale === 'fr' ? settings.locationFr : settings.locationEn}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-editorial-stroke/60 dark:border-white/10">
                <span className="text-editorial-muted dark:text-editorial-muted-dark">
                  {locale === 'fr' ? 'Disponibilité' : 'Availability'}
                </span>
                <span className="font-semibold text-emerald-700 dark:text-editorial-mint">
                  {locale === 'fr' ? settings.availabilityFr : settings.availabilityEn}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="text-editorial-muted dark:text-editorial-muted-dark">Email</span>
                <a
                  href={`mailto:${settings.email}`}
                  className="font-semibold text-editorial-accent dark:text-editorial-mint hover:underline"
                >
                  {settings.email}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowContactForm(!showContactForm)}
              className="h-[40px] px-5 rounded-[8px] bg-editorial-ink text-editorial-bg dark:bg-editorial-mint dark:text-editorial-dark text-[11px] font-medium hover:opacity-90 transition-opacity w-full sm:w-auto"
            >
              {showContactForm
                ? locale === 'fr'
                  ? 'Masquer le formulaire'
                  : 'Hide contact form'
                : locale === 'fr'
                ? 'Envoyer un message ↗'
                : 'Send a message ↗'}
            </button>

            {showContactForm && (
              <form onSubmit={handleSubmit} className="mt-5 pt-4 border-t border-editorial-stroke dark:border-white/10 space-y-3">
                <div>
                  <label className="block text-[11px] font-medium mb-1">
                    {locale === 'fr' ? 'Votre nom *' : 'Your name *'}
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jean Dupont"
                    className="w-full h-[38px] px-3 rounded-[8px] bg-editorial-paper dark:bg-editorial-dark border border-editorial-stroke dark:border-white/15 text-[12px]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium mb-1">Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="vous@exemple.com"
                    className="w-full h-[38px] px-3 rounded-[8px] bg-editorial-paper dark:bg-editorial-dark border border-editorial-stroke dark:border-white/15 text-[12px]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium mb-1">
                    {locale === 'fr' ? 'Sujet *' : 'Subject *'}
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder={locale === 'fr' ? 'Projet Web3 / Application...' : 'Web3 / Software project...'}
                    className="w-full h-[38px] px-3 rounded-[8px] bg-editorial-paper dark:bg-editorial-dark border border-editorial-stroke dark:border-white/15 text-[12px]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium mb-1">Message *</label>
                  <textarea
                    name="message"
                    rows={3}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={locale === 'fr' ? 'Décrivez votre besoin...' : 'Describe your project...'}
                    className="w-full p-3 rounded-[8px] bg-editorial-paper dark:bg-editorial-dark border border-editorial-stroke dark:border-white/15 text-[12px] resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full h-[40px] rounded-[8px] bg-editorial-accent text-white text-[12px] font-semibold hover:opacity-95"
                >
                  {submitted
                    ? locale === 'fr'
                      ? 'Message envoyé avec succès'
                      : 'Message sent successfully'
                    : locale === 'fr'
                    ? 'Envoyer le message'
                    : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Dark Banner matching Figma #3:111 ("05 / SERVICES & CONTACT") */}
        <div className="rounded-[18px] bg-editorial-dark text-editorial-bg p-6 sm:p-10 border border-editorial-stroke/20">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-editorial-mint mb-2">
            {locale === 'fr' ? '05 / SERVICES & CONTACT' : '05 / SERVICES & CONTACT'}
          </p>
          <h2 className="text-[26px] sm:text-[28px] font-bold text-editorial-bg mb-2">
            {locale === 'fr'
              ? 'Construisons quelque chose d’utile.'
              : 'Let’s build something useful together.'}
          </h2>
          <p className="text-[13px] text-editorial-muted-dark mb-6">
            {locale === 'fr'
              ? 'Smart contracts · Applications web · APIs · Prototypes produit'
              : 'Smart contracts · Web applications · APIs · Product prototypes'}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 mb-8">
            <a
              href={`mailto:${settings.email}`}
              className="h-[44px] px-5 rounded-[8px] bg-editorial-mint text-editorial-dark text-[12px] font-medium inline-flex items-center justify-center hover:opacity-95"
            >
              {locale === 'fr' ? 'Me contacter ↗' : 'Contact me ↗'}
            </a>
            <a
              href={settings.github || 'https://github.com/MikeAlladoum'}
              target="_blank"
              rel="noopener noreferrer"
              className="h-[44px] px-5 rounded-[8px] bg-editorial-panel text-editorial-bg border border-editorial-stroke/40 hover:border-editorial-mint text-[12px] font-medium inline-flex items-center justify-center"
            >
              GitHub ↗
            </a>
            <a
              href={settings.linkedin || 'https://linkedin.com/in/mikealladoum'}
              target="_blank"
              rel="noopener noreferrer"
              className="h-[44px] px-5 rounded-[8px] bg-editorial-panel text-editorial-bg border border-editorial-stroke/40 hover:border-editorial-mint text-[12px] font-medium inline-flex items-center justify-center"
            >
              LinkedIn ↗
            </a>
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="h-[44px] px-5 rounded-[8px] bg-editorial-panel text-editorial-bg border border-editorial-stroke/40 hover:border-editorial-mint text-[12px] font-medium inline-flex items-center justify-center"
            >
              WhatsApp ↗
            </a>
          </div>

          <p className="text-[11px] text-editorial-muted-dark">
            {locale === 'fr'
              ? `FAQ · Témoignages soumis puis approuvés · © ${settings.fullName}`
              : `FAQ · Moderated testimonials · © ${settings.fullName}`}
          </p>
        </div>
      </div>
    </section>
  );
};
