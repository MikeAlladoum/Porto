'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { usePortfolio } from '@/lib/portfolio-store';

export const Header: React.FC = () => {
  const { locale, setLocale, theme, toggleTheme, settings } = usePortfolio();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems =
    locale === 'fr'
      ? [
          { name: 'À propos', href: '#about' },
          { name: 'Projets', href: '#projects' },
          { name: 'Compétences', href: '#tech-stack' },
          { name: 'Certifications', href: '#certifications' },
          { name: 'Services', href: '#services' },
          { name: 'FAQ', href: '#faq' },
          { name: 'Contact', href: '#contact' },
        ]
      : [
          { name: 'About', href: '#about' },
          { name: 'Projects', href: '#projects' },
          { name: 'Skills', href: '#tech-stack' },
          { name: 'Credentials', href: '#certifications' },
          { name: 'Services', href: '#services' },
          { name: 'FAQ', href: '#faq' },
          { name: 'Contact', href: '#contact' },
        ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-editorial-bg/95 dark:bg-editorial-dark/95 backdrop-blur-md border-b border-editorial-stroke dark:border-white/10 py-3.5'
          : 'bg-editorial-bg dark:bg-editorial-dark py-5'
      }`}
    >
      <div className="max-w-[1296px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo: Clicking MA. opens /admin/login discreetly */}
          <div className="text-[26px] font-bold tracking-tight text-editorial-ink dark:text-editorial-bg flex items-center gap-2 select-none">
            <Link
              href="/admin/login"
              aria-label="MA."
              className="text-editorial-ink dark:text-editorial-bg cursor-default"
            >
              {settings.brandShort || 'MA.'}
            </Link>
            <a
              href="#"
              className="hidden sm:inline-block text-xs font-medium text-editorial-muted dark:text-editorial-muted-dark"
            >
              {settings.fullName}
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Navigation principale">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[12px] font-medium text-editorial-muted dark:text-editorial-muted-dark hover:text-editorial-ink dark:hover:text-editorial-bg transition-colors"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Controls: FR / EN + Theme Toggle + Discreet Studio Dot */}
          <div className="hidden md:flex items-center gap-2.5">
            {/* Language Switcher matching Figma Component #3:243 */}
            <button
              type="button"
              onClick={() => setLocale(locale === 'fr' ? 'en' : 'fr')}
              aria-label="Changer de langue / Switch language"
              className="h-[44px] px-3.5 rounded-[8px] bg-editorial-bg dark:bg-editorial-panel border border-editorial-stroke dark:border-white/15 text-[12px] font-medium text-editorial-ink dark:text-editorial-bg hover:bg-editorial-paper dark:hover:bg-white/10 transition-colors flex items-center gap-1.5"
            >
              <span className={locale === 'fr' ? 'font-bold text-editorial-accent dark:text-editorial-mint' : 'opacity-60'}>
                FR
              </span>
              <span className="opacity-40">/</span>
              <span className={locale === 'en' ? 'font-bold text-editorial-accent dark:text-editorial-mint' : 'opacity-60'}>
                EN
              </span>
            </button>

            {/* Hybrid Light / Dark Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'light'
                  ? locale === 'fr'
                    ? 'Activer le mode sombre'
                    : 'Switch to dark mode'
                  : locale === 'fr'
                  ? 'Activer le mode clair'
                  : 'Switch to light mode'
              }
              title={theme === 'light' ? 'Mode sombre / Dark' : 'Mode clair / Light'}
              className="h-[44px] px-3.5 rounded-[8px] bg-editorial-bg dark:bg-editorial-panel border border-editorial-stroke dark:border-white/15 text-[12px] font-medium text-editorial-ink dark:text-editorial-bg hover:bg-editorial-paper dark:hover:bg-white/10 transition-colors flex items-center gap-2"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span>Sombre</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5" />
                  <span>Clair</span>
                </>
              )}
            </button>

            {/* Discreet Studio Access (only known to owner) */}
            <Link
              href="/admin/login"
              aria-label="Accès privé"
              className="h-2.5 w-2.5 rounded-full bg-editorial-stroke/50 dark:bg-white/15 hover:bg-editorial-accent dark:hover:bg-editorial-mint transition-colors"
            />
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setLocale(locale === 'fr' ? 'en' : 'fr')}
              className="h-9 px-2.5 rounded-[8px] bg-editorial-bg dark:bg-editorial-panel border border-editorial-stroke dark:border-white/15 text-[11px] font-semibold"
            >
              {locale === 'fr' ? 'FR / en' : 'fr / EN'}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Changer le thème"
              className="h-9 w-9 rounded-[8px] bg-editorial-bg dark:bg-editorial-panel border border-editorial-stroke dark:border-white/15 text-xs flex items-center justify-center text-editorial-ink dark:text-editorial-bg"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
              className="h-9 px-3 rounded-[8px] bg-editorial-ink text-editorial-bg dark:bg-editorial-bg dark:text-editorial-ink text-xs font-medium flex items-center gap-1.5"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 p-4 rounded-[12px] bg-editorial-paper dark:bg-editorial-panel border border-editorial-stroke dark:border-white/15 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 px-3 rounded-[8px] text-[13px] font-medium text-editorial-ink dark:text-editorial-bg hover:bg-editorial-bg dark:hover:bg-white/5"
              >
                {item.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};
