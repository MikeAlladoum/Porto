'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card, EditorialTag, SectionTitle } from './UI';
import { usePortfolio } from '@/lib/portfolio-store';

export const AboutSection: React.FC = () => {
  const { locale } = usePortfolio();

  const pillars =
    locale === 'fr'
      ? [
          {
            title: 'Software craft',
            description: 'Architecture claire, code maintenable et attention aux détails.',
            tag: 'Architecture',
          },
          {
            title: 'Web3 pragmatique',
            description: 'Smart contracts et applications pensées pour les utilisateurs.',
            tag: 'Solidity',
          },
          {
            title: 'Produit & livraison',
            description: 'Transformer une idée en prototype testable et déployable.',
            tag: 'MVP',
          },
        ]
      : [
          {
            title: 'Software craft',
            description: 'Clear architecture, maintainable code, and attention to detail.',
            tag: 'Architecture',
          },
          {
            title: 'Pragmatic Web3',
            description: 'Smart contracts and decentralized apps designed for real users.',
            tag: 'Solidity',
          },
          {
            title: 'Product & delivery',
            description: 'Turning an idea into a testable and deployable prototype.',
            tag: 'MVP',
          },
        ];

  return (
    <section id="about" className="py-12">
      <div className="max-w-[1296px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          index={locale === 'fr' ? '01 / À PROPOS' : '01 / ABOUT'}
          title={
            locale === 'fr'
              ? 'Ingénierie logicielle, avec une approche produit.'
              : 'Software engineering, with a product mindset.'
          }
          subtitle={
            locale === 'fr'
              ? 'Du génie logiciel aux applications blockchain : comprendre le besoin, choisir la bonne architecture et livrer une expérience fiable.'
              : 'From software engineering to blockchain applications: understanding the need, choosing the right architecture, and delivering a reliable experience.'
          }
        />

        {/* 3 Figma Pillars (#3:22, #3:27, #3:32) */}
        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
            >
              <Card className="h-full min-h-[165px] flex flex-col justify-between">
                <div>
                  <h3 className="text-[16px] font-bold text-editorial-ink dark:text-editorial-bg mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-[12px] text-editorial-muted dark:text-editorial-muted-dark leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <div className="pt-4">
                  <EditorialTag>{pillar.tag}</EditorialTag>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Complementary Engineering Philosophy */}
        <div className="mt-6 rounded-[12px] bg-editorial-paper dark:bg-editorial-panel border border-editorial-stroke dark:border-white/10 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-[13px] font-medium text-editorial-ink dark:text-editorial-bg italic">
              {locale === 'fr'
                ? '« Comme Python, je m’adapte rapidement à chaque environnement et défi technique. »'
                : '“Like Python, I adapt quickly to every environment and technical challenge.”'}
            </p>
            <p className="text-[11px] text-editorial-muted dark:text-editorial-muted-dark mt-1">
              {locale === 'fr'
                ? 'Sécurité des smart contracts · Protocoles DeFi · Systèmes distribués & Full-stack Web3'
                : 'Smart contract security · DeFi protocols · Distributed systems & Full-stack Web3'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <EditorialTag>{locale === 'fr' ? '3+ ans d’expérience' : '3+ years experience'}</EditorialTag>
            <EditorialTag>Solidity & Solana</EditorialTag>
            <EditorialTag>Full-Stack</EditorialTag>
          </div>
        </div>
      </div>
    </section>
  );
};
