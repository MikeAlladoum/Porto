'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '@/lib/portfolio-store';
import { Card } from './UI';

export const ExperienceSection: React.FC = () => {
  const { locale, experience } = usePortfolio();

  const frTranslations: Record<number, { title: string; description: string; date: string }> = {
    1: {
      title: 'Spécialisation Blockchain & Cryptographie',
      description: 'Approfondissement des fondamentaux blockchain, consensus et sécurité cryptographique.',
      date: 'Début 2023',
    },
    2: {
      title: 'Premier Smart Contract Solidity',
      description: 'Déploiement et vérification du premier contrat intelligent sur testnet Ethereum.',
      date: 'Mi 2023',
    },
    3: {
      title: 'Développement DApp WalletConnect',
      description: 'Création d’une application de connexion multi-portefeuilles sécurisée.',
      date: 'Fin 2023',
    },
    4: {
      title: 'Plateforme DApp Enchères',
      description: 'Lancement d’une plateforme d’enchères décentralisée avec suite complète de contrats.',
      date: 'T1 2024',
    },
    5: {
      title: 'Hackathon Dev3PACK — KOYA (Solana)',
      description: 'Conception de l’application de transactions Solana KOYA.',
      date: 'T2 2024',
    },
    6: {
      title: 'Sentinel Liquidation (DeFi)',
      description: 'Développement d’un moteur d’analyse et de surveillance des risques de liquidation DeFi.',
      date: 'Actuel',
    },
  };

  return (
    <section id="experience" className="py-10">
      <div className="max-w-[1296px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-editorial-accent dark:text-editorial-mint mb-1">
            {locale === 'fr' ? 'CHRONOLOGIE TECHNIQUE' : 'ENGINEERING TIMELINE'}
          </p>
          <h3 className="text-[22px] font-bold text-editorial-ink dark:text-editorial-bg">
            {locale === 'fr' ? 'Étapes clés & réalisations' : 'Key milestones & achievements'}
          </h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {experience.map((item, index) => {
            const localized = locale === 'fr' ? frTranslations[item.id] : null;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card className="h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-semibold text-editorial-accent dark:text-editorial-mint mb-2">
                      <span>{localized ? localized.date : item.date}</span>
                      <span className="text-editorial-muted dark:text-editorial-muted-dark">
                        0{item.id}
                      </span>
                    </div>
                    <h4 className="text-[15px] font-bold text-editorial-ink dark:text-editorial-bg mb-1.5">
                      {localized ? localized.title : item.title}
                    </h4>
                    <p className="text-[12px] text-editorial-muted dark:text-editorial-muted-dark leading-relaxed">
                      {localized ? localized.description : item.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
