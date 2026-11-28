'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import { Card, EditorialTag, SectionTitle } from './UI';
import { usePortfolio } from '@/lib/portfolio-store';

interface LightboxItem {
  title: string;
  subtitle: string;
  date: string;
  description?: string;
  imageUrl: string;
  url?: string;
  documentUrl?: string;
  badgeLabel: string;
}

export const CertificationsSection: React.FC = () => {
  const { locale, certifications, education } = usePortfolio();
  const [activePanel, setActivePanel] = useState<
    'certifications' | 'education' | 'attestations' | 'all'
  >('certifications');
  const [selectedImageItem, setSelectedImageItem] = useState<LightboxItem | null>(null);

  const activeCerts = certifications.filter((c) => !c.archived);
  const officialCerts = activeCerts.filter((c) => c.category !== 'attestation');
  const attestations = activeCerts.filter((c) => c.category === 'attestation');
  const activeEducation = education.filter((e) => !e.archived);

  return (
    <section id="certifications" className="py-12">
      <div className="max-w-[1296px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          index={
            locale === 'fr'
              ? '04 / CERTIFICATIONS & FORMATION'
              : '04 / CREDENTIALS & EDUCATION'
          }
          title={
            locale === 'fr'
              ? 'Parcours & preuves vérifiables.'
              : 'Academic path & verifiable credentials.'
          }
          subtitle={
            locale === 'fr'
              ? 'Cliquez sur un panel (Certifications, Diplômes & formations ou Attestations) pour afficher tous les éléments en image avec leurs informations et liens de vérification.'
              : 'Click on any panel (Certifications, Degrees & education, or Attestations) to view all items with their image, details, and verification links.'
          }
        />

        {/* 3 Clickable Category Panels (#3:96, #3:101, #3:106) */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Panel 1: All Certifications */}
          <Card
            onClick={() => setActivePanel('certifications')}
            className={`cursor-pointer min-h-[230px] flex flex-col justify-between transition-all ${
              activePanel === 'certifications'
                ? 'ring-2 ring-editorial-accent dark:ring-editorial-mint shadow-md'
                : 'hover:border-editorial-ink/40 dark:hover:border-white/30'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[16px] font-bold text-editorial-ink dark:text-editorial-bg">
                  Certifications
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-editorial-paper dark:bg-white/10 text-xs font-bold text-editorial-accent dark:text-editorial-mint">
                  {String(officialCerts.length).padStart(2, '0')}
                </span>
              </div>
              <p className="text-[12px] text-editorial-muted dark:text-editorial-muted-dark leading-relaxed mb-3">
                {locale === 'fr'
                  ? 'Toutes les certifications réunies dans ce panel cliquable : image du certificat, organisme, date et lien de vérification.'
                  : 'All certifications in one clickable panel: certificate image, organization, date, and verification link.'}
              </p>

              {/* Mini Image Strip Preview */}
              {officialCerts.length > 0 && (
                <div className="grid grid-cols-3 gap-2 my-3">
                  {officialCerts.slice(0, 3).map((cert) => (
                    <div
                      key={`thumb-cert-${cert.id}`}
                      className="h-14 rounded-[6px] overflow-hidden border border-editorial-stroke dark:border-white/10 bg-editorial-dark relative"
                    >
                      {cert.imageUrl ? (
                        <img
                          src={cert.imageUrl}
                          alt={cert.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs font-bold text-editorial-muted-dark">
                          {cert.badge || 'CERT'}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-editorial-stroke/60 dark:border-white/10 flex items-center justify-between">
              <EditorialTag>
                {activePanel === 'certifications'
                  ? locale === 'fr'
                    ? '● Panel ouvert'
                    : '● Panel open'
                  : locale === 'fr'
                  ? 'Voir tout (' + officialCerts.length + ')'
                  : 'View all (' + officialCerts.length + ')'}
              </EditorialTag>
              <span className="text-[11px] font-semibold text-editorial-accent dark:text-editorial-mint">
                {locale === 'fr' ? 'Cliquer pour ouvrir →' : 'Click to open →'}
              </span>
            </div>
          </Card>

          {/* Panel 2: All Degrees & Education */}
          <Card
            onClick={() => setActivePanel('education')}
            className={`cursor-pointer min-h-[230px] flex flex-col justify-between transition-all ${
              activePanel === 'education'
                ? 'ring-2 ring-editorial-accent dark:ring-editorial-mint shadow-md'
                : 'hover:border-editorial-ink/40 dark:hover:border-white/30'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[16px] font-bold text-editorial-ink dark:text-editorial-bg">
                  {locale === 'fr' ? 'Diplômes & formations' : 'Degrees & education'}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-editorial-paper dark:bg-white/10 text-xs font-bold text-editorial-accent dark:text-editorial-mint">
                  {String(activeEducation.length).padStart(2, '0')}
                </span>
              </div>
              <p className="text-[12px] text-editorial-muted dark:text-editorial-muted-dark leading-relaxed mb-3">
                {locale === 'fr'
                  ? 'Tous les diplômes et formations réunis dans ce panel cliquable : visuel en image, établissement, intitulé et période.'
                  : 'All degrees and training in one clickable panel: image preview, institution, official title, and period.'}
              </p>

              {/* Mini Image Strip Preview */}
              {activeEducation.length > 0 && (
                <div className="grid grid-cols-3 gap-2 my-3">
                  {activeEducation.slice(0, 3).map((edu) => (
                    <div
                      key={`thumb-edu-${edu.id}`}
                      className="h-14 rounded-[6px] overflow-hidden border border-editorial-stroke dark:border-white/10 bg-editorial-dark relative"
                    >
                      {edu.imageUrl ? (
                        <img
                          src={edu.imageUrl}
                          alt={edu.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[11px] font-bold tracking-[0.12em] text-editorial-muted-dark">
                          EDU
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-editorial-stroke/60 dark:border-white/10 flex items-center justify-between">
              <EditorialTag>
                {activePanel === 'education'
                  ? locale === 'fr'
                    ? '● Panel ouvert'
                    : '● Panel open'
                  : locale === 'fr'
                  ? 'Voir tout (' + activeEducation.length + ')'
                  : 'View all (' + activeEducation.length + ')'}
              </EditorialTag>
              <span className="text-[11px] font-semibold text-editorial-accent dark:text-editorial-mint">
                {locale === 'fr' ? 'Cliquer pour ouvrir →' : 'Click to open →'}
              </span>
            </div>
          </Card>

          {/* Panel 3: All Attestations */}
          <Card
            onClick={() => setActivePanel('attestations')}
            className={`cursor-pointer min-h-[230px] flex flex-col justify-between transition-all ${
              activePanel === 'attestations'
                ? 'ring-2 ring-editorial-accent dark:ring-editorial-mint shadow-md'
                : 'hover:border-editorial-ink/40 dark:hover:border-white/30'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[16px] font-bold text-editorial-ink dark:text-editorial-bg">
                  Attestations
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-editorial-paper dark:bg-white/10 text-xs font-bold text-editorial-accent dark:text-editorial-mint">
                  {String(attestations.length).padStart(2, '0')}
                </span>
              </div>
              <p className="text-[12px] text-editorial-muted dark:text-editorial-muted-dark leading-relaxed mb-3">
                {locale === 'fr'
                  ? 'Toutes les attestations et distinctions réunies dans ce panel cliquable avec image, détails et preuves.'
                  : 'All attestations and awards in one clickable panel with image, details, and proof links.'}
              </p>

              {/* Mini Image Strip Preview */}
              {attestations.length > 0 && (
                <div className="grid grid-cols-3 gap-2 my-3">
                  {attestations.slice(0, 3).map((att) => (
                    <div
                      key={`thumb-att-${att.id}`}
                      className="h-14 rounded-[6px] overflow-hidden border border-editorial-stroke dark:border-white/10 bg-editorial-dark relative"
                    >
                      {att.imageUrl ? (
                        <img
                          src={att.imageUrl}
                          alt={att.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[11px] font-bold tracking-[0.12em] text-editorial-muted-dark">
                          {att.badge || 'AWARD'}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-editorial-stroke/60 dark:border-white/10 flex items-center justify-between">
              <EditorialTag>
                {activePanel === 'attestations'
                  ? locale === 'fr'
                    ? '● Panel ouvert'
                    : '● Panel open'
                  : locale === 'fr'
                  ? 'Voir tout (' + attestations.length + ')'
                  : 'View all (' + attestations.length + ')'}
              </EditorialTag>
              <span className="text-[11px] font-semibold text-editorial-accent dark:text-editorial-mint">
                {locale === 'fr' ? 'Cliquer pour ouvrir →' : 'Click to open →'}
              </span>
            </div>
          </Card>
        </div>

        {/* Unified Interactive Panel Viewer */}
        <div className="rounded-[16px] bg-editorial-paper dark:bg-editorial-panel border border-editorial-stroke dark:border-white/10 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-editorial-stroke dark:border-white/10">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-editorial-accent dark:text-editorial-mint">
                {activePanel === 'certifications'
                  ? locale === 'fr'
                    ? 'PANEL ACTIF · CERTIFICATIONS OFFICIELLES'
                    : 'ACTIVE PANEL · OFFICIAL CERTIFICATIONS'
                  : activePanel === 'education'
                  ? locale === 'fr'
                    ? 'PANEL ACTIF · DIPLÔMES & FORMATIONS'
                    : 'ACTIVE PANEL · DEGREES & EDUCATION'
                  : activePanel === 'attestations'
                  ? locale === 'fr'
                    ? 'PANEL ACTIF · ATTESTATIONS & DISTINCTIONS'
                    : 'ACTIVE PANEL · ATTESTATIONS & AWARDS'
                  : locale === 'fr'
                  ? 'PANEL COMPLET · TOUS LES ÉLÉMENTS'
                  : 'FULL PANEL · ALL CREDENTIALS'}
              </span>
              <h3 className="text-[20px] font-bold text-editorial-ink dark:text-editorial-bg mt-1">
                {activePanel === 'certifications'
                  ? locale === 'fr'
                    ? `Toutes les certifications (${officialCerts.length})`
                    : `All Certifications (${officialCerts.length})`
                  : activePanel === 'education'
                  ? locale === 'fr'
                    ? `Tous les diplômes & formations (${activeEducation.length})`
                    : `All Degrees & Education (${activeEducation.length})`
                  : activePanel === 'attestations'
                  ? locale === 'fr'
                    ? `Toutes les attestations (${attestations.length})`
                    : `All Attestations (${attestations.length})`
                  : locale === 'fr'
                  ? `Vue complète (${officialCerts.length + activeEducation.length + attestations.length})`
                  : `All Credentials (${officialCerts.length + activeEducation.length + attestations.length})`}
              </h3>
            </div>

            {/* Quick Switcher Pills inside the Panel */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActivePanel('certifications')}
                className={`px-3.5 py-2 rounded-[8px] text-[12px] font-semibold transition-colors ${
                  activePanel === 'certifications'
                    ? 'bg-editorial-ink text-editorial-bg dark:bg-editorial-bg dark:text-editorial-ink'
                    : 'bg-editorial-bg dark:bg-white/5 text-editorial-muted dark:text-editorial-muted-dark border border-editorial-stroke dark:border-white/10'
                }`}
              >
                Certifications ({officialCerts.length})
              </button>
              <button
                type="button"
                onClick={() => setActivePanel('education')}
                className={`px-3.5 py-2 rounded-[8px] text-[12px] font-semibold transition-colors ${
                  activePanel === 'education'
                    ? 'bg-editorial-ink text-editorial-bg dark:bg-editorial-bg dark:text-editorial-ink'
                    : 'bg-editorial-bg dark:bg-white/5 text-editorial-muted dark:text-editorial-muted-dark border border-editorial-stroke dark:border-white/10'
                }`}
              >
                {locale === 'fr' ? 'Diplômes & formations' : 'Degrees & education'} (
                {activeEducation.length})
              </button>
              <button
                type="button"
                onClick={() => setActivePanel('attestations')}
                className={`px-3.5 py-2 rounded-[8px] text-[12px] font-semibold transition-colors ${
                  activePanel === 'attestations'
                    ? 'bg-editorial-ink text-editorial-bg dark:bg-editorial-bg dark:text-editorial-ink'
                    : 'bg-editorial-bg dark:bg-white/5 text-editorial-muted dark:text-editorial-muted-dark border border-editorial-stroke dark:border-white/10'
                }`}
              >
                Attestations ({attestations.length})
              </button>
              <button
                type="button"
                onClick={() => setActivePanel('all')}
                className={`px-3.5 py-2 rounded-[8px] text-[12px] font-semibold transition-colors ${
                  activePanel === 'all'
                    ? 'bg-editorial-ink text-editorial-bg dark:bg-editorial-bg dark:text-editorial-ink'
                    : 'bg-editorial-bg dark:bg-white/5 text-editorial-muted dark:text-editorial-muted-dark border border-editorial-stroke dark:border-white/10'
                }`}
              >
                {locale === 'fr' ? 'Tout voir' : 'View all'}
              </button>
            </div>
          </div>

          {/* Grid of Image + Metadata Cards inside the Active Panel */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(activePanel === 'certifications' || activePanel === 'all') &&
              officialCerts.map((cert) => (
                <motion.div
                  key={`cert-${cert.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card
                    variant="default"
                    className="h-full flex flex-col justify-between overflow-hidden p-0"
                  >
                    <div>
                      {/* Certificate Image Header */}
                      <div
                        onClick={() =>
                          cert.imageUrl &&
                          setSelectedImageItem({
                            title: cert.title,
                            subtitle: cert.issuer,
                            date: cert.date,
                            description: cert.description,
                            imageUrl: cert.imageUrl,
                            url: cert.url,
                            documentUrl: cert.documentUrl,
                            badgeLabel: 'CERTIFICATION',
                          })
                        }
                        className="relative h-48 w-full bg-editorial-dark border-b border-editorial-stroke dark:border-white/10 overflow-hidden cursor-zoom-in group"
                      >
                        {cert.imageUrl ? (
                          <img
                            src={cert.imageUrl}
                            alt={cert.title}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-sm font-bold tracking-widest text-editorial-muted-dark">
                            {cert.badge || 'CERT'}
                          </div>
                        )}
                        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-[6px] bg-black/70 backdrop-blur-sm text-white text-[10px] font-semibold opacity-90 group-hover:opacity-100 flex items-center gap-1.5">
                          <Maximize2 className="w-3 h-3" />
                          <span>{locale === 'fr' ? 'Agrandir' : 'Zoom'}</span>
                        </div>
                      </div>

                      {/* Certificate Information */}
                      <div className="p-5">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-editorial-accent dark:text-editorial-mint">
                            Certification · {cert.date}
                          </span>
                          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-editorial-accent/10 text-editorial-accent dark:bg-editorial-mint/10 dark:text-editorial-mint">{cert.badge || 'CERT'}</span>
                        </div>
                        <h4 className="text-[15px] font-bold text-editorial-ink dark:text-editorial-bg mb-1">
                          {cert.title}
                        </h4>
                        <p className="text-[12px] font-semibold text-editorial-ink/80 dark:text-editorial-bg/80 mb-2">
                          {cert.issuer}
                        </p>
                        {cert.description && (
                          <p className="text-[12px] text-editorial-muted dark:text-editorial-muted-dark leading-relaxed">
                            {cert.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="px-5 py-3.5 border-t border-editorial-stroke dark:border-white/10 flex items-center justify-between gap-3 text-[11px] font-medium bg-editorial-paper/50 dark:bg-white/[0.02]">
                      <div className="flex items-center gap-3">
                        {cert.url && (
                          <a
                            href={cert.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-editorial-accent dark:text-editorial-mint font-semibold hover:underline"
                          >
                            {locale === 'fr' ? 'Vérifier ↗' : 'Verify ↗'}
                          </a>
                        )}
                        {cert.documentUrl && (
                          <a
                            href={cert.documentUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-editorial-muted dark:text-editorial-muted-dark hover:text-editorial-ink dark:hover:text-editorial-bg"
                          >
                            {locale === 'fr' ? 'Document PDF ↗' : 'PDF Document ↗'}
                          </a>
                        )}
                      </div>
                      {cert.imageUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedImageItem({
                              title: cert.title,
                              subtitle: cert.issuer,
                              date: cert.date,
                              description: cert.description,
                              imageUrl: cert.imageUrl!,
                              url: cert.url,
                              documentUrl: cert.documentUrl,
                              badgeLabel: 'CERTIFICATION',
                            })
                          }
                          className="text-editorial-ink dark:text-editorial-bg hover:underline font-semibold"
                        >
                          {locale === 'fr' ? 'Voir image' : 'View image'}
                        </button>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ))}

            {(activePanel === 'education' || activePanel === 'all') &&
              activeEducation.map((edu) => (
                <motion.div
                  key={`edu-${edu.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card
                    variant="default"
                    className="h-full flex flex-col justify-between overflow-hidden p-0"
                  >
                    <div>
                      {/* Diploma / Formation Image Header */}
                      <div
                        onClick={() =>
                          edu.imageUrl &&
                          setSelectedImageItem({
                            title: edu.title,
                            subtitle: edu.institution,
                            date: `${edu.startYear} – ${edu.endYear}`,
                            description: edu.description,
                            imageUrl: edu.imageUrl,
                            documentUrl: edu.documentUrl,
                            badgeLabel:
                              locale === 'fr' ? 'DIPLÔME & FORMATION' : 'DEGREE & EDUCATION',
                          })
                        }
                        className="relative h-48 w-full bg-editorial-dark border-b border-editorial-stroke dark:border-white/10 overflow-hidden cursor-zoom-in group"
                      >
                        {edu.imageUrl ? (
                          <img
                            src={edu.imageUrl}
                            alt={edu.title}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-4xl">
                            EDU
                          </div>
                        )}
                        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-[6px] bg-black/70 backdrop-blur-sm text-white text-[10px] font-semibold opacity-90 group-hover:opacity-100 flex items-center gap-1.5">
                          <Maximize2 className="w-3 h-3" />
                          <span>{locale === 'fr' ? 'Agrandir' : 'Zoom'}</span>
                        </div>
                      </div>

                      {/* Diploma / Formation Information */}
                      <div className="p-5">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-editorial-accent dark:text-editorial-mint">
                            {locale === 'fr' ? 'Diplôme / Formation' : 'Education'} ·{' '}
                            {edu.startYear} — {edu.endYear}
                          </span>
                          <span>EDU</span>
                        </div>
                        <h4 className="text-[15px] font-bold text-editorial-ink dark:text-editorial-bg mb-1">
                          {edu.title}
                        </h4>
                        <p className="text-[12px] font-semibold text-editorial-ink/80 dark:text-editorial-bg/80 mb-2">
                          {edu.institution}
                        </p>
                        <p className="text-[12px] text-editorial-muted dark:text-editorial-muted-dark leading-relaxed">
                          {edu.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-3.5 border-t border-editorial-stroke dark:border-white/10 flex items-center justify-between text-[11px] font-medium bg-editorial-paper/50 dark:bg-white/[0.02]">
                      <span className="text-editorial-muted dark:text-editorial-muted-dark">
                        {edu.startYear} – {edu.endYear}
                      </span>
                      <div className="flex items-center gap-3">
                        {edu.documentUrl && (
                          <a
                            href={edu.documentUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-editorial-accent dark:text-editorial-mint font-semibold hover:underline"
                          >
                            {locale === 'fr' ? 'Document ↗' : 'Document ↗'}
                          </a>
                        )}
                        {edu.imageUrl && (
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedImageItem({
                                title: edu.title,
                                subtitle: edu.institution,
                                date: `${edu.startYear} – ${edu.endYear}`,
                                description: edu.description,
                                imageUrl: edu.imageUrl!,
                                documentUrl: edu.documentUrl,
                                badgeLabel:
                                  locale === 'fr' ? 'DIPLÔME & FORMATION' : 'DEGREE & EDUCATION',
                              })
                            }
                            className="text-editorial-ink dark:text-editorial-bg hover:underline font-semibold"
                          >
                            {locale === 'fr' ? 'Voir image' : 'View image'}
                          </button>
                        )}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}

            {(activePanel === 'attestations' || activePanel === 'all') &&
              attestations.map((att) => (
                <motion.div
                  key={`att-${att.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card
                    variant="default"
                    className="h-full flex flex-col justify-between overflow-hidden p-0"
                  >
                    <div>
                      {/* Attestation Image Header */}
                      <div
                        onClick={() =>
                          att.imageUrl &&
                          setSelectedImageItem({
                            title: att.title,
                            subtitle: att.issuer,
                            date: att.date,
                            description: att.description,
                            imageUrl: att.imageUrl,
                            url: att.url,
                            documentUrl: att.documentUrl,
                            badgeLabel: 'ATTESTATION',
                          })
                        }
                        className="relative h-48 w-full bg-editorial-dark border-b border-editorial-stroke dark:border-white/10 overflow-hidden cursor-zoom-in group"
                      >
                        {att.imageUrl ? (
                          <img
                            src={att.imageUrl}
                            alt={att.title}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[13px] font-bold tracking-[0.14em] text-editorial-muted-dark">
                            {att.badge || 'AWARD'}
                          </div>
                        )}
                        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-[6px] bg-black/70 backdrop-blur-sm text-white text-[10px] font-semibold opacity-90 group-hover:opacity-100 flex items-center gap-1.5">
                          <Maximize2 className="w-3 h-3" />
                          <span>{locale === 'fr' ? 'Agrandir' : 'Zoom'}</span>
                        </div>
                      </div>

                      {/* Attestation Information */}
                      <div className="p-5">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-editorial-accent dark:text-editorial-mint">
                            Attestation · {att.date}
                          </span>
                          <span>{att.badge || 'AWARD'}</span>
                        </div>
                        <h4 className="text-[15px] font-bold text-editorial-ink dark:text-editorial-bg mb-1">
                          {att.title}
                        </h4>
                        <p className="text-[12px] font-semibold text-editorial-ink/80 dark:text-editorial-bg/80 mb-2">
                          {att.issuer}
                        </p>
                        {att.description && (
                          <p className="text-[12px] text-editorial-muted dark:text-editorial-muted-dark leading-relaxed">
                            {att.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="px-5 py-3.5 border-t border-editorial-stroke dark:border-white/10 flex items-center justify-between gap-3 text-[11px] font-medium bg-editorial-paper/50 dark:bg-white/[0.02]">
                      <div className="flex items-center gap-3">
                        {att.url && (
                          <a
                            href={att.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-editorial-accent dark:text-editorial-mint font-semibold hover:underline"
                          >
                            {locale === 'fr' ? 'Preuve / Dépôt ↗' : 'Proof / Repo ↗'}
                          </a>
                        )}
                        {att.documentUrl && (
                          <a
                            href={att.documentUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-editorial-muted dark:text-editorial-muted-dark hover:text-editorial-ink dark:hover:text-editorial-bg"
                          >
                            {locale === 'fr' ? 'Document ↗' : 'Document ↗'}
                          </a>
                        )}
                      </div>
                      {att.imageUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedImageItem({
                              title: att.title,
                              subtitle: att.issuer,
                              date: att.date,
                              description: att.description,
                              imageUrl: att.imageUrl!,
                              url: att.url,
                              documentUrl: att.documentUrl,
                              badgeLabel: 'ATTESTATION',
                            })
                          }
                          className="text-editorial-ink dark:text-editorial-bg hover:underline font-semibold"
                        >
                          {locale === 'fr' ? 'Voir image' : 'View image'}
                        </button>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal for viewing Certificate / Diploma Image + Info */}
      <AnimatePresence>
        {selectedImageItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImageItem(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full rounded-[16px] bg-editorial-bg dark:bg-editorial-panel border border-editorial-stroke dark:border-white/15 overflow-hidden shadow-2xl"
            >
              <div className="relative bg-editorial-dark max-h-[60vh] overflow-hidden flex items-center justify-center">
                <img
                  src={selectedImageItem.imageUrl}
                  alt={selectedImageItem.title}
                  className="w-full h-auto max-h-[60vh] object-contain"
                />
                <button
                  type="button"
                  onClick={() => setSelectedImageItem(null)}
                  className="absolute top-4 right-4 h-9 w-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black transition-colors"
                  aria-label="Fermer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-editorial-accent dark:text-editorial-mint">
                    {selectedImageItem.badgeLabel} · {selectedImageItem.date}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-editorial-ink dark:text-editorial-bg mb-1">
                  {selectedImageItem.title}
                </h3>
                <p className="text-sm font-semibold text-editorial-ink/80 dark:text-editorial-bg/80 mb-2">
                  {selectedImageItem.subtitle}
                </p>
                {selectedImageItem.description && (
                  <p className="text-xs text-editorial-muted dark:text-editorial-muted-dark leading-relaxed mb-4">
                    {selectedImageItem.description}
                  </p>
                )}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-editorial-stroke dark:border-white/10">
                  <div className="flex items-center gap-4 text-xs font-semibold">
                    {selectedImageItem.url && (
                      <a
                        href={selectedImageItem.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-editorial-accent dark:text-editorial-mint hover:underline"
                      >
                        {locale === 'fr' ? 'Lien de vérification officiel ↗' : 'Official Verification Link ↗'}
                      </a>
                    )}
                    {selectedImageItem.documentUrl && (
                      <a
                        href={selectedImageItem.documentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-editorial-ink dark:text-editorial-bg hover:underline"
                      >
                        {locale === 'fr' ? 'Ouvrir le document PDF ↗' : 'Open PDF Document ↗'}
                      </a>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedImageItem(null)}
                    className="px-4 py-2 rounded-[8px] bg-editorial-ink text-editorial-bg dark:bg-editorial-bg dark:text-editorial-ink text-xs font-semibold"
                  >
                    {locale === 'fr' ? 'Fermer' : 'Close'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
