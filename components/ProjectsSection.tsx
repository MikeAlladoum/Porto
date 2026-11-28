'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio, DEFAULT_PROJECT_COVERS } from '@/lib/portfolio-store';
import { EditorialTag } from './UI';

export const ProjectsSection: React.FC = () => {
  const { locale, projects, settings } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<'featured' | 'all'>('featured');

  const activeProjects = projects.filter((p) => !p.archived);
  const displayedProjects =
    selectedCategory === 'featured'
      ? activeProjects.filter((p) => p.featured)
      : activeProjects;

  return (
    <section id="projects" className="py-8">
      <div className="max-w-[1296px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dark Featured Projects Container matching Figma #3:37 */}
        <div className="rounded-[18px] bg-editorial-dark text-editorial-bg p-6 sm:p-10 border border-editorial-stroke/20">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-editorial-mint mb-2">
                {locale === 'fr' ? '02 / PROJETS SÉLECTIONNÉS' : '02 / FEATURED PROJECTS'}
              </p>
              <h2 className="text-[26px] sm:text-[28px] font-bold text-editorial-bg leading-tight">
                {locale === 'fr'
                  ? 'Du concret, du code, des démos.'
                  : 'Real products, clean code, live demos.'}
              </h2>
            </div>

            {/* Filter Toggle: Featured vs All Projects */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('featured')}
                className={`px-3.5 py-2 rounded-[8px] text-[11px] font-medium transition-all ${
                  selectedCategory === 'featured'
                    ? 'bg-editorial-mint text-editorial-dark font-semibold'
                    : 'bg-editorial-panel text-editorial-muted-dark border border-white/15 hover:text-editorial-bg'
                }`}
              >
                {locale === 'fr' ? 'Projets vedettes' : 'Featured'} (
                {activeProjects.filter((p) => p.featured).length})
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3.5 py-2 rounded-[8px] text-[11px] font-medium transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-editorial-mint text-editorial-dark font-semibold'
                    : 'bg-editorial-panel text-editorial-muted-dark border border-white/15 hover:text-editorial-bg'
                }`}
              >
                {locale === 'fr' ? 'Tous les projets' : 'All projects'} ({activeProjects.length})
              </button>
            </div>
          </div>

          {/* Projects Grid matching Figma #3:40, #3:49, #3:56 + Approved Cover Image Update #11:2 */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProjects.map((project, index) => {
              const coverSrc =
                project.coverImage || DEFAULT_PROJECT_COVERS[project.id] || null;
              const desc =
                locale === 'fr'
                  ? project.descriptionFr || project.description
                  : project.description;

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  className="rounded-[12px] bg-editorial-panel border border-editorial-stroke/30 overflow-hidden flex flex-col justify-between group hover:border-editorial-mint/60 transition-all"
                >
                  {/* Individual Admin-Managed Cover Image with consistent aspect ratio, readability overlay & fallback */}
                  <div>
                    <div className="relative h-[148px] w-full bg-[#161922] overflow-hidden border-b border-white/10">
                      {coverSrc ? (
                        <img
                          src={coverSrc}
                          alt={project.title}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#171C24] to-[#202738]">
                          <span className="text-xs font-mono font-bold tracking-widest text-editorial-mint/80 border border-editorial-mint/20 px-2.5 py-1 rounded bg-editorial-mint/5">
                            {project.title.slice(0, 4).toUpperCase()}
                          </span>
                        </div>
                      )}
                      {/* Readability gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-editorial-panel via-editorial-panel/30 to-transparent" />

                      {/* Top Badges: Status & Featured */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-editorial-dark/85 backdrop-blur-sm border border-white/15 text-[10px] font-medium text-editorial-muted-dark">
                          {project.status === 'Completed'
                            ? locale === 'fr'
                              ? 'Publié'
                              : 'Completed'
                            : locale === 'fr'
                            ? 'En cours'
                            : 'In Progress'}
                        </span>
                        {project.featured && (
                          <span className="px-2.5 py-0.5 rounded-full bg-editorial-mint/20 backdrop-blur-sm border border-editorial-mint/50 text-[10px] font-semibold text-editorial-mint">
                            {locale === 'fr' ? 'Vedette' : 'Featured'}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5">
                      <h3 className="text-[16px] font-bold text-editorial-bg mb-2 leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-[12px] text-editorial-muted-dark leading-relaxed line-clamp-3">
                        {desc}
                      </p>
                    </div>
                  </div>

                  {/* Footer: Tech Tags + GitHub & Live Demo Links */}
                  <div className="px-5 pb-5 pt-2">
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {(project.stack || []).map((tech) => (
                        <EditorialTag key={tech} variant="dark">
                          {tech}
                        </EditorialTag>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3 text-[11px] font-medium">
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-editorial-muted-dark hover:text-editorial-mint transition-colors inline-flex items-center gap-1"
                        >
                          <span>GitHub ↗</span>
                        </a>
                      ) : (
                        <span className="text-white/30 text-[10px]">
                          {locale === 'fr' ? 'Dépôt privé' : 'Private repo'}
                        </span>
                      )}

                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1 rounded-[6px] bg-editorial-mint/15 text-editorial-mint hover:bg-editorial-mint hover:text-editorial-dark transition-colors inline-flex items-center gap-1 font-semibold"
                        >
                          <span>{locale === 'fr' ? 'Démo live ↗' : 'Live Demo ↗'}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Bottom Caption & GitHub CTA matching Figma #3:63 */}
          <div className="mt-8 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[12px] text-editorial-muted-dark">
              {locale === 'fr'
                ? 'Chaque fiche : image de couverture personnalisable · technologies · GitHub · démo live · statut vedette.'
                : 'Each card: customizable cover image · technologies · GitHub · live demo · featured status.'}
            </p>
            <a
              href={settings.github || 'https://github.com/MikeAlladoum'}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] font-semibold text-editorial-mint hover:underline whitespace-nowrap"
            >
              {locale === 'fr' ? 'Voir le profil GitHub complet ↗' : 'Visit full GitHub profile ↗'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
