'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '@/lib/portfolio-store';

export const HeroSection: React.FC = () => {
  const { locale, settings, activeCvUrl, recordCvDownload } = usePortfolio();
  const [showPhoto, setShowPhoto] = useState(false);

  // Alternate smoothly every 6 seconds between /assets/avatar.svg and /image.jpg without layout shift
  useEffect(() => {
    const interval = setInterval(() => {
      setShowPhoto((prev) => !prev);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const roleBadge = locale === 'fr' ? settings.roleBadgeFr : settings.roleBadgeEn;
  const heroTitle = locale === 'fr' ? settings.heroTitleFr : settings.heroTitleEn;
  const heroSubtitle = locale === 'fr' ? settings.heroSubtitleFr : settings.heroSubtitleEn;
  const locationText = locale === 'fr' ? settings.locationFr : settings.locationEn;
  const availabilityText = locale === 'fr' ? settings.availabilityFr : settings.availabilityEn;

  return (
    <section id="accueil" className="pt-4 pb-12">
      <div className="max-w-[1296px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="rounded-[18px] bg-editorial-paper dark:bg-editorial-panel border border-editorial-stroke/70 dark:border-white/10 p-6 sm:p-10 lg:p-12"
        >
          <div className="grid lg:grid-cols-[1fr_320px] gap-8 lg:gap-12 items-center">
            {/* Left Editorial Content */}
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-editorial-accent dark:text-editorial-mint">
                  {roleBadge}
                </span>
                <span className="text-editorial-stroke dark:text-white/20">·</span>
                <span className="text-[11px] font-semibold text-editorial-ink dark:text-editorial-bg">
                  {settings.fullName}
                </span>
              </div>

              <h1 className="text-[34px] sm:text-[44px] lg:text-[50px] font-bold text-editorial-ink dark:text-editorial-bg leading-[1.12] tracking-tight whitespace-pre-line mb-5">
                {heroTitle}
              </h1>

              <p className="text-[15px] text-editorial-muted dark:text-editorial-muted-dark max-w-[590px] leading-relaxed mb-7">
                {heroSubtitle}
              </p>

              {/* CTA Buttons matching Figma #3:11 and #3:13 */}
              <div className="flex flex-wrap items-center gap-3.5 mb-7">
                <a
                  href="#projects"
                  className="h-[44px] min-w-[190px] px-5 rounded-[8px] bg-editorial-ink text-editorial-bg dark:bg-editorial-mint dark:text-editorial-dark text-[12px] font-medium inline-flex items-center justify-center hover:opacity-90 transition-opacity"
                >
                  {locale === 'fr' ? 'Explorer mes projets ↗' : 'Explore my projects ↗'}
                </a>

                <a
                  href={activeCvUrl}
                  download="CV_Mike_Alladoum.pdf"
                  onClick={recordCvDownload}
                  className="h-[44px] min-w-[190px] px-5 rounded-[8px] bg-editorial-bg dark:bg-editorial-dark text-editorial-ink dark:text-editorial-bg border border-editorial-stroke dark:border-white/20 text-[12px] font-medium inline-flex items-center justify-center hover:bg-editorial-paper dark:hover:bg-white/5 transition-colors"
                >
                  {locale === 'fr' ? 'Télécharger mon CV ↓' : 'Download my CV ↓'}
                </a>
              </div>

              {/* Dynamic Location & Availability status matching Figma #3:15 */}
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-editorial-muted dark:text-editorial-muted-dark">
                <span
                  className={`inline-block w-2 h-2 rounded-full ${
                    settings.available ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                />
                <span>
                  {locationText} · {availabilityText}
                </span>
              </div>
            </div>

            {/* Right Portrait Box matching Figma #3:16 (300x280, radius 16px, #12141A, 6s crossfade between /image.jpg and /assets/avatar.svg) */}
            <div className="flex flex-col items-center lg:items-end">
              <div
                className="relative w-full max-w-[300px] h-[280px] rounded-[16px] bg-editorial-dark border border-editorial-stroke overflow-hidden shadow-editorial select-none"
                aria-label={`${settings.fullName} portrait`}
              >
                {/* Existing Avatar (/assets/avatar.svg) */}
                <img
                  src="/assets/avatar.svg"
                  alt={`${settings.fullName} — Avatar`}
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
                    showPhoto ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                />

                {/* Existing Real Photo (/image.jpg) */}
                <img
                  src="/image.jpg"
                  alt={`${settings.fullName} — Photo`}
                  className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-1000 ease-in-out ${
                    showPhoto ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                />

                {/* Subtle bottom badge with name & switch indicator */}
                <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-[10px] bg-editorial-dark/80 backdrop-blur-sm border border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-[12px] font-bold text-editorial-bg leading-tight">
                      {settings.fullName}
                    </p>
                    <p className="text-[10px] text-editorial-muted-dark">
                      Blockchain & Web3 Engineer
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPhoto((prev) => !prev)}
                    title={
                      locale === 'fr'
                        ? 'Alternance automatique 6s (cliquer pour basculer)'
                        : 'Auto-alternates every 6s (click to toggle)'
                    }
                    className="flex items-center gap-1 px-2 py-1 rounded-full bg-white/10 text-[10px] text-editorial-mint hover:bg-white/20"
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-all ${
                        !showPhoto ? 'bg-editorial-mint scale-125' : 'bg-white/40'
                      }`}
                    />
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-all ${
                        showPhoto ? 'bg-editorial-mint scale-125' : 'bg-white/40'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
