'use client';

import React from 'react';
import Link from 'next/link';
import { usePortfolio } from '@/lib/portfolio-store';

export const Footer: React.FC = () => {
  const { locale, settings } = usePortfolio();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-editorial-stroke dark:border-white/10 py-8 mt-6">
      <div className="max-w-[1296px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-editorial-muted dark:text-editorial-muted-dark">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/login"
            aria-label="MA."
            className="font-bold text-editorial-ink dark:text-editorial-bg cursor-default select-none"
          >
            {settings.brandShort || 'MA.'}
          </Link>
          <span>
            <Link href="/admin/login" className="cursor-default select-none">
              ©
            </Link>{' '}
            {currentYear} {settings.fullName}.{' '}
            {locale === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={settings.github || 'https://github.com/MikeAlladoum'}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-editorial-ink dark:hover:text-editorial-bg"
          >
            GitHub
          </a>
          <a
            href={settings.linkedin || 'https://linkedin.com/in/mikealladoum'}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-editorial-ink dark:hover:text-editorial-bg"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${settings.email}`}
            className="hover:text-editorial-ink dark:hover:text-editorial-bg"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};
