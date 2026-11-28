'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card, EditorialTag, SectionTitle } from './UI';
import { usePortfolio } from '@/lib/portfolio-store';

export const TechStackSection: React.FC = () => {
  const { locale, skillCategories } = usePortfolio();

  return (
    <section id="tech-stack" className="py-12">
      <div className="max-w-[1296px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          index={locale === 'fr' ? '03 / COMPÉTENCES' : '03 / SKILLS & STACK'}
          title={
            locale === 'fr'
              ? 'Une expertise transversale.'
              : 'Cross-functional engineering expertise.'
          }
          subtitle={
            locale === 'fr'
              ? 'Des smart contracts à l’interface utilisateur et à la gestion des données.'
              : 'From smart contracts to user interfaces and data pipelines.'
          }
        />

        <div className="grid md:grid-cols-3 gap-6">
          {skillCategories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
            >
              <Card className="h-full min-h-[165px] flex flex-col justify-between">
                <div>
                  <h3 className="text-[16px] font-bold text-editorial-ink dark:text-editorial-bg mb-2">
                    {locale === 'fr' ? cat.titleFr : cat.titleEn}
                  </h3>
                  <p className="text-[12px] text-editorial-muted dark:text-editorial-muted-dark leading-relaxed">
                    {locale === 'fr' ? cat.descriptionFr : cat.descriptionEn}
                  </p>
                </div>

                <div className="pt-4 flex flex-wrap gap-1.5">
                  {cat.tags.map((tech) => (
                    <EditorialTag key={tech}>{tech}</EditorialTag>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
