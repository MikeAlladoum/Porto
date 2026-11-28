'use client';

import React, { useEffect } from 'react';
import Home from '../page';
import { usePortfolio } from '@/lib/portfolio-store';
import { useParams, useRouter } from 'next/navigation';

export default function LocalePage() {
  const params = useParams();
  const router = useRouter();
  const { setLocale } = usePortfolio();

  useEffect(() => {
    const slug = String(params?.locale || '').toLowerCase();
    if (slug === 'adminlogin' || slug === 'login') {
      router.replace('/admin/login');
      return;
    }
    if (slug === 'admindashboard' || slug === 'dashboard') {
      router.replace('/admin/dashboard');
      return;
    }
    if (slug === 'en' || slug === 'fr') {
      setLocale(slug);
    }
  }, [params, router, setLocale]);

  return <Home />;
}
