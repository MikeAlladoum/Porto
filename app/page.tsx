'use client';

import './globals.css';
import React from 'react';
import {
  Header,
  HeroSection,
  AboutSection,
  TechStackSection,
  ProjectsSection,
  CertificationsSection,
  ExperienceSection,
  TestimonialsSection,
  ContactSection,
  Footer,
} from '@/components';

export default function Home() {
  return (
    <main className="min-h-screen bg-editorial-bg dark:bg-editorial-dark text-editorial-ink dark:text-editorial-bg transition-colors duration-200">
      {/* Header / Navigation */}
      <Header />

      {/* Editorial Hero Section */}
      <HeroSection />

      {/* 01 / À PROPOS */}
      <AboutSection />

      {/* 02 / PROJETS SÉLECTIONNÉS (Dark Surface) */}
      <ProjectsSection />

      {/* 03 / COMPÉTENCES */}
      <TechStackSection />

      {/* 04 / CERTIFICATIONS & FORMATION */}
      <CertificationsSection />

      {/* Chronologie Technique */}
      <ExperienceSection />

      {/* Services & Témoignages (avec formulaire Recommander Mike) */}
      <TestimonialsSection />

      {/* FAQ + Contact + 05 / SERVICES & CONTACT */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
