'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  projects as initialDataProjects,
  certifications as initialDataCertifications,
  testimonials as initialDataTestimonials,
  experience as initialDataExperience,
  techStack as initialDataTechStack,
  socialLinks as initialDataSocialLinks,
} from './data';

export type Locale = 'fr' | 'en';
export type ThemeMode = 'light' | 'dark';

export interface ProjectItem {
  id: number;
  title: string;
  description: string;
  descriptionFr?: string;
  image?: string;
  coverImage?: string | null;
  stack: string[];
  tech?: string[];
  github?: string | null;
  demo?: string | null;
  live?: string | null;
  featured: boolean;
  status: 'Completed' | 'In Progress' | string;
  archived?: boolean;
}

export interface CertificationItem {
  id: number;
  title: string;
  issuer: string;
  organization?: string;
  date: string;
  year?: number;
  description?: string;
  badge?: string;
  imageUrl?: string | null;
  url?: string;
  documentUrl?: string;
  category?: 'certification' | 'attestation';
  archived?: boolean;
}

export interface EducationItem {
  id: number;
  title: string;
  institution: string;
  startYear: number;
  endYear: string;
  description: string;
  imageUrl?: string | null;
  documentUrl?: string;
  archived?: boolean;
}

export interface CVItem {
  id: string;
  filename: string;
  size: number;
  uploadDate: string;
  contentType: string;
  base64: string;
  active: boolean;
}

export interface TestimonialItem {
  id: string | number;
  name: string;
  author?: string;
  role: string;
  company?: string;
  profileUrl?: string;
  content: string;
  text?: string;
  avatar?: string;
  status: 'approved' | 'pending' | 'rejected';
  createdAt?: string;
  archived?: boolean;
}

export interface SkillCategoryItem {
  id: string;
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  tags: string[];
}

export interface ServiceItem {
  id: string;
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  tags?: string[];
}

export interface FAQItem {
  id: string;
  questionFr: string;
  questionEn: string;
  answerFr: string;
  answerEn: string;
}

export interface ContactMessageItem {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read?: boolean;
}

export interface SiteSettings {
  fullName: string;
  brandShort: string;
  roleBadgeFr: string;
  roleBadgeEn: string;
  heroTitleFr: string;
  heroTitleEn: string;
  heroSubtitleFr: string;
  heroSubtitleEn: string;
  locationFr: string;
  locationEn: string;
  availabilityFr: string;
  availabilityEn: string;
  available: boolean;
  email: string;
  whatsapp: string;
  github: string;
  linkedin: string;
  twitter: string;
  responseTimeFr: string;
  responseTimeEn: string;
}

export interface AnalyticsData {
  pageViews: number;
  cvDownloads: number;
  uniqueVisitors: number;
  sessionDuration: string;
  monthlyActivity: number[];
  lastUpdated: string;
}

// Default curated cover images (SVG data URLs with dark editorial aesthetic) so projects look crisp out of the box
export const DEFAULT_PROJECT_COVERS: Record<number, string> = {
  1: 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#12141A"/><stop offset="50%" stop-color="#1E2538"/><stop offset="100%" stop-color="#283552"/></linearGradient></defs><rect width="800" height="450" fill="url(#g1)"/><circle cx="650" cy="100" r="180" fill="#4F66E8" opacity="0.18"/><circle cx="160" cy="360" r="140" fill="#B2E0C7" opacity="0.14"/><text x="48" y="90" fill="#B2E0C7" font-family="Inter, sans-serif" font-size="14" font-weight="700" letter-spacing="2">SOLANA · DEV3PACK HACKATHON</text><text x="48" y="150" fill="#FCFCFA" font-family="Inter, sans-serif" font-size="38" font-weight="700">KOYA Protocol</text><rect x="48" y="185" width="120" height="4" rx="2" fill="#4F66E8"/></svg>`),
  2: 'data:image/svg+xml+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450"><defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#12141A"/><stop offset="100%" stop-color="#1F2937"/></linearGradient></defs><rect width="800" height="450" fill="url(#g2)"/><circle cx="680" cy="320" r="160" fill="#B2E0C7" opacity="0.15"/><text x="48" y="90" fill="#B2E0C7" font-family="Inter, sans-serif" font-size="14" font-weight="700" letter-spacing="2">DEFI RISK ENGINE · REAL-TIME</text><text x="48" y="150" fill="#FCFCFA" font-family="Inter, sans-serif" font-size="38" font-weight="700">Sentinel Liquidation</text><rect x="48" y="185" width="120" height="4" rx="2" fill="#B2E0C7"/></svg>`),
  3: 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450"><rect width="800" height="450" fill="#151923"/><circle cx="620" cy="120" r="150" fill="#4F66E8" opacity="0.2"/><text x="48" y="90" fill="#B2E0C7" font-family="Inter, sans-serif" font-size="14" font-weight="700" letter-spacing="2">MULTI-WALLET · AUTHENTICATION</text><text x="48" y="150" fill="#FCFCFA" font-family="Inter, sans-serif" font-size="38" font-weight="700">WalletConnect DApp</text><rect x="48" y="185" width="120" height="4" rx="2" fill="#4F66E8"/></svg>`),
  4: 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450"><rect width="800" height="450" fill="#171B26"/><circle cx="200" cy="110" r="140" fill="#B2E0C7" opacity="0.12"/><text x="48" y="90" fill="#B2E0C7" font-family="Inter, sans-serif" font-size="14" font-weight="700" letter-spacing="2">ETHEREUM SMART CONTRACTS</text><text x="48" y="150" fill="#FCFCFA" font-family="Inter, sans-serif" font-size="38" font-weight="700">DApp Enchères</text><rect x="48" y="185" width="120" height="4" rx="2" fill="#B2E0C7"/></svg>`),
};

const DEFAULT_PROJECTS: ProjectItem[] = initialDataProjects.map((p) => {
  const frDescriptions: Record<number, string> = {
    1: 'Application de transaction construite sur la blockchain Solana lors du hackathon Dev3PACK. Intégration fluide de wallet et interface Web3 moderne pour des transactions rapides et sécurisées.',
    2: 'Outil avancé de surveillance DeFi pour suivre et analyser les risques de liquidation en temps réel avec tableau de bord analytique.',
    3: 'Application de connexion multi-wallets sécurisée avec gestion de session et authentification Web3 intuitive.',
    4: "Plateforme d'enchères décentralisée reposant sur des smart contracts Solidity avec système d'offres transparent sur Ethereum.",
    5: 'Application Python complète pour l’analyse et la visualisation de données commerciales.',
    6: 'Système distribué intelligent pour la surveillance et l’analyse de température en temps réel sur plusieurs nœuds.',
  };

  return {
    ...p,
    descriptionFr: frDescriptions[p.id] || p.description,
    coverImage: DEFAULT_PROJECT_COVERS[p.id] || null,
    tech: p.stack,
    live: p.demo,
    archived: false,
  };
});

export function buildCredentialImage(
  badgeText: string,
  title: string,
  issuer: string,
  year: string,
  accentColor = '#4F66E8'
): string {
  const safeBadge = badgeText.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const safeTitle = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const safeIssuer = issuer.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const safeYear = year.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return (
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="480" viewBox="0 0 800 480">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#12141A"/>
            <stop offset="60%" stop-color="#1A1E29"/>
            <stop offset="100%" stop-color="#23293A"/>
          </linearGradient>
        </defs>
        <rect width="800" height="480" fill="url(#bg)"/>
        <rect x="24" y="24" width="752" height="432" rx="14" fill="none" stroke="${accentColor}" stroke-opacity="0.45" stroke-width="2"/>
        <rect x="36" y="36" width="728" height="408" rx="10" fill="none" stroke="#B2E0C7" stroke-opacity="0.18" stroke-width="1"/>
        <circle cx="690" cy="110" r="130" fill="${accentColor}" opacity="0.14"/>
        <circle cx="120" cy="390" r="110" fill="#B2E0C7" opacity="0.1"/>
        <text x="64" y="88" fill="#B2E0C7" font-family="Inter, sans-serif" font-size="13" font-weight="700" letter-spacing="2.5">${safeBadge}</text>
        <text x="64" y="135" fill="#C7C9D4" font-family="Inter, sans-serif" font-size="15" font-weight="500">Décerné à / Awarded to : Mike Alladoum</text>
        <text x="64" y="205" fill="#FCFCFA" font-family="Inter, sans-serif" font-size="30" font-weight="700">${safeTitle}</text>
        <rect x="64" y="235" width="110" height="4" rx="2" fill="${accentColor}"/>
        <text x="64" y="295" fill="#C7C9D4" font-family="Inter, sans-serif" font-size="18" font-weight="600">${safeIssuer}</text>
        <text x="64" y="395" fill="#B2E0C7" font-family="Inter, sans-serif" font-size="14" font-weight="600">DATE / PÉRIODE : ${safeYear}</text>
        <circle cx="680" cy="370" r="38" fill="${accentColor}" fill-opacity="0.22" stroke="#B2E0C7" stroke-width="2"/>
        <text x="680" y="376" text-anchor="middle" fill="#FCFCFA" font-family="Inter, sans-serif" font-size="13" font-weight="700">VÉRIFIÉ</text>
      </svg>`
    )
  );
}

const DEFAULT_CERTIFICATIONS: CertificationItem[] = [
  {
    id: 1,
    title: 'Blockchain Specialization',
    issuer: 'University at Buffalo / Coursera',
    organization: 'University at Buffalo / Coursera',
    date: '2024',
    year: 2024,
    description: 'Spécialisation complète en architecture blockchain, cryptographie et smart contracts Solidity.',
    badge: 'CHAIN',
    imageUrl: buildCredentialImage('CERTIFICATION OFFICIELLE', 'Blockchain Specialization', 'University at Buffalo · Coursera', '2024', '#4F66E8'),
    url: 'https://www.coursera.org',
    documentUrl: '/cv.pdf',
    category: 'certification',
    archived: false,
  },
  {
    id: 2,
    title: 'Binance Academy Certification',
    issuer: 'Binance Academy',
    organization: 'Binance Academy',
    date: '2024',
    year: 2024,
    description: 'Fondamentaux des infrastructures Web3, sécurité des actifs numériques et protocoles DeFi.',
    badge: 'DOCS',
    imageUrl: buildCredentialImage('CERTIFICATION OFFICIELLE', 'Binance Academy Track', 'Binance Academy', '2024', '#4F66E8'),
    url: 'https://academy.binance.com',
    documentUrl: '/cv.pdf',
    category: 'certification',
    archived: false,
  },
  {
    id: 3,
    title: 'Dev3PACK Hackathon — KOYA',
    issuer: 'Dev3PACK',
    organization: 'Dev3PACK',
    date: '2024',
    year: 2024,
    description: 'Attestation officielle de réalisation du projet Solana KOYA lors du hackathon Dev3PACK.',
    badge: 'AWARD',
    imageUrl: buildCredentialImage('ATTESTATION DE LAURÉAT', 'Dev3PACK Hackathon — KOYA', 'Dev3PACK · Solana Ecosystem', '2024', '#10B981'),
    url: 'https://github.com/MikeAlladoum/KOYA-',
    documentUrl: '/cv.pdf',
    category: 'attestation',
    archived: false,
  },
  {
    id: 4,
    title: 'Web3 & Smart Contract Security',
    issuer: 'OpenZeppelin / Udemy',
    organization: 'OpenZeppelin / Udemy',
    date: '2024',
    year: 2024,
    description: 'Bonnes pratiques d’audit, prévention des vulnérabilités EVM et optimisation du gas.',
    badge: 'SECURITY',
    imageUrl: buildCredentialImage('CERTIFICATION SÉCURITÉ', 'Web3 & Smart Contract Security', 'OpenZeppelin · Udemy', '2024', '#4F66E8'),
    url: 'https://openzeppelin.com',
    documentUrl: '/cv.pdf',
    category: 'certification',
    archived: false,
  },
];

const DEFAULT_EDUCATION: EducationItem[] = [
  {
    id: 1,
    title: 'Ingénierie Génie Logiciel & Systèmes Distribués',
    institution: 'Institut Africain de Technologie',
    startYear: 2024,
    endYear: 'Présent',
    description: 'Formation complète en génie logiciel, architecture applicative et spécialisation blockchain.',
    imageUrl: buildCredentialImage('DIPLÔME & FORMATION D’INGÉNIEUR', 'Génie Logiciel & Systèmes Distribués', 'Institut Africain de Technologie', '2024 — Présent', '#6366F1'),
    documentUrl: '/cv.pdf',
    archived: false,
  },
  {
    id: 2,
    title: 'CS50x — Computer Science',
    institution: 'Harvard University (edX)',
    startYear: 2023,
    endYear: '2024',
    description: 'Algorithmique, structures de données, programmation bas niveau et architectures web.',
    imageUrl: buildCredentialImage('DIPLÔME & FORMATION UNIVERSITAIRE', 'CS50x — Computer Science', 'Harvard University (edX)', '2023 — 2024', '#6366F1'),
    documentUrl: '/cv.pdf',
    archived: false,
  },
  {
    id: 3,
    title: 'Baccalauréat Scientifique & Informatique',
    institution: 'Lycée Moderne de Lomé',
    startYear: 2022,
    endYear: '2022',
    description: 'Diplôme de fin d’études secondaires avec spécialisation en sciences mathématiques et informatique.',
    imageUrl: buildCredentialImage('DIPLÔME D’ÉTAT', 'Baccalauréat Scientifique & Informatique', 'Lycée Moderne de Lomé', '2022', '#6366F1'),
    documentUrl: '/cv.pdf',
    archived: false,
  },
];

const DEFAULT_TESTIMONIALS: TestimonialItem[] = initialDataTestimonials.map((t) => ({
  ...t,
  author: t.name,
  text: t.content,
  company: t.role.split(',')[1]?.trim() || '',
  status: 'approved' as const,
  createdAt: '2024-06-15T10:00:00.000Z',
  archived: false,
}));

const DEFAULT_SKILL_CATEGORIES: SkillCategoryItem[] = [
  {
    id: 'blockchain-web3',
    titleFr: 'Blockchain & Web3',
    titleEn: 'Blockchain & Web3',
    descriptionFr: 'Smart contracts, DApps, wallets et intégration EVM / Solana.',
    descriptionEn: 'Smart contracts, DApps, wallets and EVM / Solana integration.',
    tags: ['Solidity', 'Hardhat', 'Ethers.js', 'Web3.js', 'Solana', 'WalletConnect', 'MetaMask'],
  },
  {
    id: 'fullstack',
    titleFr: 'Full-stack',
    titleEn: 'Full-stack',
    descriptionFr: 'Interfaces web modernes, API robustes et logique métier.',
    descriptionEn: 'Modern web interfaces, robust APIs and business logic.',
    tags: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Node.js', 'Tailwind CSS'],
  },
  {
    id: 'data-tooling',
    titleFr: 'Data & tooling',
    titleEn: 'Data & tooling',
    descriptionFr: 'Modélisation des données, scripts Python et workflow de livraison.',
    descriptionEn: 'Data modeling, Python scripting and delivery workflows.',
    tags: ['PostgreSQL', 'MySQL', 'Python', 'Git', 'GitHub'],
  },
];

const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'srv-1',
    titleFr: 'Smart contracts & DApps',
    titleEn: 'Smart contracts & DApps',
    descriptionFr: 'Développement, tests et intégration de fonctionnalités Web3 sécurisées sur EVM et Solana.',
    descriptionEn: 'Development, testing and integration of secure Web3 features on EVM and Solana.',
    tags: ['Solidity', 'Solana', 'WalletConnect'],
  },
  {
    id: 'srv-2',
    titleFr: 'Web & backend',
    titleEn: 'Web & backend',
    descriptionFr: 'Applications web complètes, APIs REST et intégrations de bases de données fiables.',
    descriptionEn: 'Full-featured web applications, REST APIs and reliable database integrations.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
  },
  {
    id: 'srv-3',
    titleFr: 'Prototype produit',
    titleEn: 'Product prototyping',
    descriptionFr: 'Valider rapidement une idée avec un MVP testable, une architecture propre et déployable.',
    descriptionEn: 'Quickly validate an idea with a testable MVP and a clean, deployable architecture.',
    tags: ['MVP', 'Architecture', 'UI/UX'],
  },
];

const DEFAULT_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    questionFr: 'Quels types de projets réalisez-vous ?',
    questionEn: 'What types of projects do you build?',
    answerFr: 'Je conçois des applications web complètes (Next.js, React, Node.js, Python), des smart contracts Solidity/Solana, des tableaux de bord DeFi et des prototypes produits (MVP) prêts pour la production.',
    answerEn: 'I build full-stack web applications (Next.js, React, Node.js, Python), Solidity/Solana smart contracts, DeFi dashboards, and production-ready product prototypes (MVPs).',
  },
  {
    id: 'faq-2',
    questionFr: 'Comment collaborer à distance ?',
    questionEn: 'How does remote collaboration work?',
    answerFr: 'Basé à Lomé (GMT+0), je travaille avec des équipes et clients internationaux via GitHub, des points réguliers, une documentation claire et des livraisons incrémentales vérifiables.',
    answerEn: 'Based in Lomé (GMT+0), I work with international teams and clients through GitHub, regular check-ins, clear documentation, and verifiable incremental deliveries.',
  },
  {
    id: 'faq-3',
    questionFr: 'Comment vérifier une certification ?',
    questionEn: 'How can I verify a certification?',
    answerFr: 'Chaque certification et diplôme présenté dans la section dédiée comporte l’organisme émetteur, l’année officielle ainsi qu’un lien direct de vérification ou le document associé.',
    answerEn: 'Every certification and degree listed in the credentials section includes the issuing organization, official year, and a direct verification link or attached document.',
  },
];

const DEFAULT_SETTINGS: SiteSettings = {
  fullName: 'Mike Alladoum',
  brandShort: 'MA.',
  roleBadgeFr: 'INGÉNIEUR LOGICIEL · BLOCKCHAIN & WEB3 · 3+ ANS D’EXPÉRIENCE',
  roleBadgeEn: 'SOFTWARE ENGINEER · BLOCKCHAIN & WEB3 · 3+ YEARS EXP.',
  heroTitleFr: 'Je conçois des produits\nnumériques utiles.',
  heroTitleEn: 'I build thoughtful,\nuseful digital products.',
  heroSubtitleFr:
    'Je conçois des logiciels soignés, des applications fiables et des expériences Web3 sécurisées — de l’idée jusqu’au déploiement en production.',
  heroSubtitleEn:
    'I build thoughtful software, reliable applications and secure Web3 experiences — from idea to deployment.',
  locationFr: 'Lomé, Togo',
  locationEn: 'Lomé, Togo',
  availabilityFr: 'Disponible pour opportunités à distance',
  availabilityEn: 'Available for remote opportunities',
  available: true,
  email: 'djekourman.alladoum@gmail.com',
  whatsapp: '+22892361187',
  github: 'https://github.com/MikeAlladoum',
  linkedin: 'https://linkedin.com/in/mikealladoum',
  twitter: 'https://x.com/Mike_Alladoum',
  responseTimeFr: '24-48 heures',
  responseTimeEn: '24-48 hours',
};

const DEFAULT_ANALYTICS: AnalyticsData = {
  pageViews: 3420,
  cvDownloads: 126,
  uniqueVisitors: 1240,
  sessionDuration: '3m 42s',
  monthlyActivity: [120, 145, 180, 220, 195, 280, 250, 310, 290, 350, 330, 400],
  lastUpdated: new Date().toISOString(),
};

interface PortfolioContextValue {
  locale: Locale;
  setLocale: (loc: Locale) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  projects: ProjectItem[];
  saveProjects: (items: ProjectItem[]) => void;
  certifications: CertificationItem[];
  saveCertifications: (items: CertificationItem[]) => void;
  education: EducationItem[];
  saveEducation: (items: EducationItem[]) => void;
  cvs: CVItem[];
  saveCVs: (items: CVItem[]) => void;
  activeCvUrl: string;
  recordCvDownload: () => void;
  testimonials: TestimonialItem[];
  saveTestimonials: (items: TestimonialItem[]) => void;
  submitPublicTestimonial: (payload: {
    name: string;
    content: string;
    company?: string;
    profileUrl?: string;
  }) => void;
  skillCategories: SkillCategoryItem[];
  saveSkillCategories: (items: SkillCategoryItem[]) => void;
  services: ServiceItem[];
  saveServices: (items: ServiceItem[]) => void;
  faqs: FAQItem[];
  saveFaqs: (items: FAQItem[]) => void;
  settings: SiteSettings;
  saveSettings: (settings: SiteSettings) => void;
  analytics: AnalyticsData;
  saveAnalytics: (analytics: AnalyticsData) => void;
  messages: ContactMessageItem[];
  submitContactMessage: (msg: Omit<ContactMessageItem, 'id' | 'createdAt'>) => void;
  deleteContactMessage: (id: string) => void;
  experience: typeof initialDataExperience;
  socialLinks: typeof initialDataSocialLinks;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function safeReadStorage<T>(key: string, fallbackKey: string | null, defaultVal: T): T {
  if (typeof window === 'undefined') return defaultVal;
  try {
    const raw = localStorage.getItem(key) || (fallbackKey ? localStorage.getItem(fallbackKey) : null);
    if (!raw) return defaultVal;
    const parsed = JSON.parse(raw);
    if (Array.isArray(defaultVal) && (!Array.isArray(parsed) || parsed.length === 0)) {
      return defaultVal;
    }
    return parsed as T;
  } catch {
    return defaultVal;
  }
}

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>('fr');
  const [theme, setThemeState] = useState<ThemeMode>('light');
  const [projects, setProjectsState] = useState<ProjectItem[]>(DEFAULT_PROJECTS);
  const [certifications, setCertificationsState] = useState<CertificationItem[]>(DEFAULT_CERTIFICATIONS);
  const [education, setEducationState] = useState<EducationItem[]>(DEFAULT_EDUCATION);
  const [cvs, setCvsState] = useState<CVItem[]>([]);
  const [testimonials, setTestimonialsState] = useState<TestimonialItem[]>(DEFAULT_TESTIMONIALS);
  const [skillCategories, setSkillCategoriesState] = useState<SkillCategoryItem[]>(DEFAULT_SKILL_CATEGORIES);
  const [services, setServicesState] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [faqs, setFaqsState] = useState<FAQItem[]>(DEFAULT_FAQS);
  const [settings, setSettingsState] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [analytics, setAnalyticsState] = useState<AnalyticsData>(DEFAULT_ANALYTICS);
  const [messages, setMessagesState] = useState<ContactMessageItem[]>([]);

  // Hydrate from localStorage on mount & keep compatibility with public/admin/dashboard.html keys
  useEffect(() => {
    const savedLocale = localStorage.getItem('ma_locale') as Locale | null;
    if (savedLocale === 'fr' || savedLocale === 'en') {
      setLocaleState(savedLocale);
    }

    const savedTheme = (localStorage.getItem('ma_theme') || localStorage.getItem('adminTheme')) as ThemeMode | null;
    if (savedTheme === 'dark' || savedTheme === 'light') {
      setThemeState(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Projects normalization
    const rawProjects = safeReadStorage<any[]>('adminProjects', 'projects', DEFAULT_PROJECTS);
    const normalizedProjects: ProjectItem[] = rawProjects.map((p, idx) => ({
      id: Number(p.id || idx + 1),
      title: p.title || 'Projet',
      description: p.description || '',
      descriptionFr: p.descriptionFr || p.description || '',
      image: p.image || '',
      coverImage:
        p.coverImage !== undefined
          ? p.coverImage
          : DEFAULT_PROJECT_COVERS[Number(p.id || idx + 1)] || null,
      stack: Array.isArray(p.stack) ? p.stack : Array.isArray(p.tech) ? p.tech : [],
      tech: Array.isArray(p.tech) ? p.tech : Array.isArray(p.stack) ? p.stack : [],
      github: p.github || null,
      demo: p.demo || p.live || null,
      live: p.live || p.demo || null,
      featured: Boolean(p.featured),
      status: p.status || 'Completed',
      archived: Boolean(p.archived),
    }));
    setProjectsState(normalizedProjects);

    // Certifications normalization
    const rawCerts = safeReadStorage<any[]>('adminCertificates', 'certificates', DEFAULT_CERTIFICATIONS);
    const normalizedCerts: CertificationItem[] = rawCerts.map((c, idx) => {
      const title = c.title || '';
      const issuer = c.issuer || c.organization || '';
      const date = String(c.date || c.year || '2024');
      const category = c.category || 'certification';
      const defaultCert = DEFAULT_CERTIFICATIONS.find((dc) => dc.id === Number(c.id || idx + 1));
      return {
        id: Number(c.id || idx + 1),
        title,
        issuer,
        organization: c.organization || issuer,
        date,
        year: Number(c.year || c.date || 2024),
        description: c.description || '',
        badge: c.badge || 'CERT',
        url: c.url || '',
        documentUrl: c.documentUrl || '/cv.pdf',
        imageUrl:
          c.imageUrl ||
          defaultCert?.imageUrl ||
          buildCredentialImage(
            title,
            issuer,
            date,
            category === 'attestation' ? 'ATTESTATION' : 'CERTIFICATION OFFICIELLE',
            category === 'attestation' ? '#10B981' : '#3B82F6'
          ),
        category,
        archived: Boolean(c.archived),
      };
    });
    setCertificationsState(normalizedCerts);

    // Education normalization
    const rawEdu = safeReadStorage<any[]>('adminEducation', 'education', DEFAULT_EDUCATION);
    const normalizedEdu: EducationItem[] = rawEdu.map((e, idx) => {
      const title = e.title || '';
      const institution = e.institution || '';
      const startYear = Number(e.startYear || e.start_year || 2023);
      const endYear = String(e.endYear || e.end_year || 'Présent');
      const defaultEdu = DEFAULT_EDUCATION.find((de) => de.id === Number(e.id || idx + 1));
      return {
        id: Number(e.id || idx + 1),
        title,
        institution,
        startYear,
        endYear,
        description: e.description || '',
        documentUrl: e.documentUrl || '/cv.pdf',
        imageUrl:
          e.imageUrl ||
          defaultEdu?.imageUrl ||
          buildCredentialImage(
            title,
            institution,
            `${startYear} – ${endYear}`,
            'DIPLÔME & FORMATION',
            '#8B5CF6'
          ),
        archived: Boolean(e.archived),
      };
    });
    setEducationState(normalizedEdu);

    // CVs
    const rawCvs = safeReadStorage<CVItem[]>('adminCVs', 'cvs', []);
    setCvsState(rawCvs);

    // Testimonials
    const rawTests = safeReadStorage<any[]>('adminTestimonials', 'testimonials', DEFAULT_TESTIMONIALS);
    const normalizedTests: TestimonialItem[] = rawTests.map((t, idx) => ({
      id: t.id || `test_${idx + 1}`,
      name: t.name || t.author || 'Anonyme',
      author: t.author || t.name || 'Anonyme',
      role: t.role || t.company || 'Collaborateur / Client',
      company: t.company || '',
      profileUrl: t.profileUrl || '',
      content: t.content || t.text || '',
      text: t.text || t.content || '',
      avatar: t.avatar || (t.name ? t.name.slice(0, 2).toUpperCase() : 'MA'),
      status: t.status || 'approved',
      createdAt: t.createdAt || new Date().toISOString(),
      archived: Boolean(t.archived),
    }));
    setTestimonialsState(normalizedTests);

    setSkillCategoriesState(safeReadStorage('ma_skills', null, DEFAULT_SKILL_CATEGORIES));
    setServicesState(safeReadStorage('ma_services', null, DEFAULT_SERVICES));
    setFaqsState(safeReadStorage('ma_faqs', null, DEFAULT_FAQS));

    const storedSettings = safeReadStorage<Partial<SiteSettings>>('ma_settings', null, DEFAULT_SETTINGS);
    const mergedSettings: SiteSettings = {
      ...DEFAULT_SETTINGS,
      ...storedSettings,
      heroSubtitleFr:
        !storedSettings.heroSubtitleFr ||
        storedSettings.heroSubtitleFr ===
          'I build thoughtful software, reliable applications and secure Web3 experiences — from idea to deployment.'
          ? DEFAULT_SETTINGS.heroSubtitleFr
          : storedSettings.heroSubtitleFr,
      roleBadgeFr:
        !storedSettings.roleBadgeFr || storedSettings.roleBadgeFr.includes('2 ANS')
          ? DEFAULT_SETTINGS.roleBadgeFr
          : storedSettings.roleBadgeFr,
      roleBadgeEn:
        !storedSettings.roleBadgeEn || storedSettings.roleBadgeEn.includes('2 YEARS')
          ? DEFAULT_SETTINGS.roleBadgeEn
          : storedSettings.roleBadgeEn,
    };
    setSettingsState(mergedSettings);
    if (typeof window !== 'undefined') {
      localStorage.setItem('ma_settings', JSON.stringify(mergedSettings));
    }

    const initialAnalytics = {
      ...DEFAULT_ANALYTICS,
      ...safeReadStorage('adminAnalytics', 'analytics', DEFAULT_ANALYTICS),
    };
    const initialMessages = safeReadStorage('ma_messages', null, []);
    const initialSkills = safeReadStorage('ma_skills', null, DEFAULT_SKILL_CATEGORIES);
    const initialServices = safeReadStorage('ma_services', null, DEFAULT_SERVICES);
    const initialFaqs = safeReadStorage('ma_faqs', null, DEFAULT_FAQS);

    setAnalyticsState(initialAnalytics);
    setMessagesState(initialMessages);

    // Sync with Server & Supabase (/api/portfolio)
    fetch('/api/portfolio')
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        const s = payload?.state;
        if (!s || Object.keys(s).length === 0) {
          // Seed initial state to server & Supabase if empty
          fetch('/api/portfolio', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              state: {
                projects: normalizedProjects,
                certifications: normalizedCerts,
                education: normalizedEdu,
                cvs: rawCvs,
                testimonials: normalizedTests,
                skillCategories: initialSkills,
                services: initialServices,
                faqs: initialFaqs,
                settings: mergedSettings,
                analytics: initialAnalytics,
                messages: initialMessages,
              },
            }),
          }).catch(() => {});
          return;
        }

        if (Array.isArray(s.projects) && s.projects.length > 0) {
          const srvProjects: ProjectItem[] = s.projects.map((p: any, idx: number) => ({
            id: Number(p.id || idx + 1),
            title: p.title || 'Projet',
            description: p.description || '',
            descriptionFr: p.descriptionFr || p.description || '',
            image: p.image || '',
            coverImage:
              p.coverImage !== undefined
                ? p.coverImage
                : DEFAULT_PROJECT_COVERS[Number(p.id || idx + 1)] || null,
            stack: Array.isArray(p.stack) ? p.stack : Array.isArray(p.tech) ? p.tech : [],
            tech: Array.isArray(p.tech) ? p.tech : Array.isArray(p.stack) ? p.stack : [],
            github: p.github || null,
            demo: p.demo || p.live || null,
            live: p.live || p.demo || null,
            featured: Boolean(p.featured),
            status: p.status || 'Completed',
            archived: Boolean(p.archived),
          }));
          setProjectsState(srvProjects);
          localStorage.setItem('adminProjects', JSON.stringify(srvProjects));
          localStorage.setItem('projects', JSON.stringify(srvProjects));
        }

        if (Array.isArray(s.certifications) && s.certifications.length > 0) {
          const srvCerts: CertificationItem[] = s.certifications.map((c: any, idx: number) => {
            const title = c.title || '';
            const issuer = c.issuer || c.organization || '';
            const date = String(c.date || c.year || '2024');
            const category = c.category || 'certification';
            const defaultCert = DEFAULT_CERTIFICATIONS.find(
              (dc) => dc.id === Number(c.id || idx + 1)
            );
            return {
              id: Number(c.id || idx + 1),
              title,
              issuer,
              organization: c.organization || issuer,
              date,
              year: Number(c.year || c.date || 2024),
              description: c.description || '',
              badge: c.badge || 'CERT',
              url: c.url || '',
              documentUrl: c.documentUrl || '/cv.pdf',
              imageUrl:
                c.imageUrl ||
                defaultCert?.imageUrl ||
                buildCredentialImage(
                  title,
                  issuer,
                  date,
                  category === 'attestation' ? 'ATTESTATION' : 'CERTIFICATION OFFICIELLE',
                  category === 'attestation' ? '#10B981' : '#3B82F6'
                ),
              category,
              archived: Boolean(c.archived),
            };
          });
          setCertificationsState(srvCerts);
          localStorage.setItem('adminCertificates', JSON.stringify(srvCerts));
          localStorage.setItem('certificates', JSON.stringify(srvCerts));
        }

        if (Array.isArray(s.education) && s.education.length > 0) {
          const srvEdu: EducationItem[] = s.education.map((e: any, idx: number) => {
            const title = e.title || '';
            const institution = e.institution || '';
            const startYear = Number(e.startYear || e.start_year || 2023);
            const endYear = String(e.endYear || e.end_year || 'Présent');
            const defaultEdu = DEFAULT_EDUCATION.find(
              (de) => de.id === Number(e.id || idx + 1)
            );
            return {
              id: Number(e.id || idx + 1),
              title,
              institution,
              startYear,
              endYear,
              description: e.description || '',
              documentUrl: e.documentUrl || '/cv.pdf',
              imageUrl:
                e.imageUrl ||
                defaultEdu?.imageUrl ||
                buildCredentialImage(
                  title,
                  institution,
                  `${startYear} – ${endYear}`,
                  'DIPLÔME & FORMATION',
                  '#8B5CF6'
                ),
              archived: Boolean(e.archived),
            };
          });
          setEducationState(srvEdu);
          localStorage.setItem('adminEducation', JSON.stringify(srvEdu));
          localStorage.setItem('education', JSON.stringify(srvEdu));
        }

        if (Array.isArray(s.cvs) && s.cvs.length > 0) {
          setCvsState(s.cvs);
          localStorage.setItem('adminCVs', JSON.stringify(s.cvs));
          localStorage.setItem('cvs', JSON.stringify(s.cvs));
        }

        if (Array.isArray(s.testimonials) && s.testimonials.length > 0) {
          setTestimonialsState(s.testimonials);
          localStorage.setItem('adminTestimonials', JSON.stringify(s.testimonials));
          localStorage.setItem('testimonials', JSON.stringify(s.testimonials));
        }

        if (Array.isArray(s.skillCategories) && s.skillCategories.length > 0) {
          setSkillCategoriesState(s.skillCategories);
          localStorage.setItem('ma_skills', JSON.stringify(s.skillCategories));
        }

        if (Array.isArray(s.services) && s.services.length > 0) {
          setServicesState(s.services);
          localStorage.setItem('ma_services', JSON.stringify(s.services));
        }

        if (Array.isArray(s.faqs) && s.faqs.length > 0) {
          setFaqsState(s.faqs);
          localStorage.setItem('ma_faqs', JSON.stringify(s.faqs));
        }

        if (s.settings && typeof s.settings === 'object') {
          const nextSrvSettings: SiteSettings = {
            ...DEFAULT_SETTINGS,
            ...s.settings,
            heroSubtitleFr:
              !s.settings.heroSubtitleFr ||
              s.settings.heroSubtitleFr ===
                'I build thoughtful software, reliable applications and secure Web3 experiences — from idea to deployment.'
                ? DEFAULT_SETTINGS.heroSubtitleFr
                : s.settings.heroSubtitleFr,
          };
          setSettingsState(nextSrvSettings);
          localStorage.setItem('ma_settings', JSON.stringify(nextSrvSettings));
        }

        if (s.analytics && typeof s.analytics === 'object') {
          setAnalyticsState({ ...DEFAULT_ANALYTICS, ...s.analytics });
        }

        if (Array.isArray(s.messages)) {
          setMessagesState(s.messages);
          localStorage.setItem('ma_messages', JSON.stringify(s.messages));
        }
      })
      .catch(() => {});
  }, []);

  const syncSectionToServer = useCallback((section: string, data: any) => {
    if (typeof window === 'undefined') return;
    fetch('/api/portfolio', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ section, data }),
    }).catch(() => {});
  }, []);

  const setLocale = useCallback((loc: Locale) => {
    setLocaleState(loc);
    if (typeof window !== 'undefined') {
      localStorage.setItem('ma_locale', loc);
    }
  }, []);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    setThemeState(nextTheme);
    if (typeof window !== 'undefined') {
      localStorage.setItem('ma_theme', nextTheme);
      localStorage.setItem('adminTheme', nextTheme);
      document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }, [theme, setTheme]);

  const saveProjects = useCallback(
    (items: ProjectItem[]) => {
      const normalized = items.map((p) => ({
        ...p,
        tech: p.stack,
        live: p.demo,
      }));
      setProjectsState(normalized);
      if (typeof window !== 'undefined') {
        localStorage.setItem('adminProjects', JSON.stringify(normalized));
        localStorage.setItem('projects', JSON.stringify(normalized));
      }
      syncSectionToServer('projects', normalized);
    },
    [syncSectionToServer]
  );

  const saveCertifications = useCallback(
    (items: CertificationItem[]) => {
      const normalized = items.map((c) => ({
        ...c,
        organization: c.issuer,
        year: Number(c.date) || c.year || new Date().getFullYear(),
      }));
      setCertificationsState(normalized);
      if (typeof window !== 'undefined') {
        localStorage.setItem('adminCertificates', JSON.stringify(normalized));
        localStorage.setItem('certificates', JSON.stringify(normalized));
      }
      syncSectionToServer('certifications', normalized);
    },
    [syncSectionToServer]
  );

  const saveEducation = useCallback(
    (items: EducationItem[]) => {
      setEducationState(items);
      if (typeof window !== 'undefined') {
        localStorage.setItem('adminEducation', JSON.stringify(items));
        localStorage.setItem('education', JSON.stringify(items));
      }
      syncSectionToServer('education', items);
    },
    [syncSectionToServer]
  );

  const saveCVs = useCallback(
    (items: CVItem[]) => {
      setCvsState(items);
      if (typeof window !== 'undefined') {
        localStorage.setItem('adminCVs', JSON.stringify(items));
        localStorage.setItem('cvs', JSON.stringify(items));
      }
      syncSectionToServer('cvs', items);
    },
    [syncSectionToServer]
  );

  const saveTestimonials = useCallback(
    (items: TestimonialItem[]) => {
      const normalized = items.map((t) => ({
        ...t,
        author: t.name,
        text: t.content,
      }));
      setTestimonialsState(normalized);
      if (typeof window !== 'undefined') {
        localStorage.setItem('adminTestimonials', JSON.stringify(normalized));
        localStorage.setItem('testimonials', JSON.stringify(normalized));
      }
      syncSectionToServer('testimonials', normalized);
    },
    [syncSectionToServer]
  );

  const submitPublicTestimonial = useCallback(
    (payload: { name: string; content: string; company?: string; profileUrl?: string }) => {
      const newEntry: TestimonialItem = {
        id: `test_${Date.now()}`,
        name: payload.name.trim(),
        author: payload.name.trim(),
        role: payload.company?.trim() || 'Client / Partenaire',
        company: payload.company?.trim() || '',
        profileUrl: payload.profileUrl?.trim() || '',
        content: payload.content.trim(),
        text: payload.content.trim(),
        avatar: payload.name ? payload.name.slice(0, 2).toUpperCase() : 'MA',
        status: 'pending',
        createdAt: new Date().toISOString(),
        archived: false,
      };
      const updated = [newEntry, ...testimonials];
      saveTestimonials(updated);
    },
    [testimonials, saveTestimonials]
  );

  const saveSkillCategories = useCallback(
    (items: SkillCategoryItem[]) => {
      setSkillCategoriesState(items);
      if (typeof window !== 'undefined') {
        localStorage.setItem('ma_skills', JSON.stringify(items));
      }
      syncSectionToServer('skillCategories', items);
    },
    [syncSectionToServer]
  );

  const saveServices = useCallback(
    (items: ServiceItem[]) => {
      setServicesState(items);
      if (typeof window !== 'undefined') {
        localStorage.setItem('ma_services', JSON.stringify(items));
      }
      syncSectionToServer('services', items);
    },
    [syncSectionToServer]
  );

  const saveFaqs = useCallback(
    (items: FAQItem[]) => {
      setFaqsState(items);
      if (typeof window !== 'undefined') {
        localStorage.setItem('ma_faqs', JSON.stringify(items));
      }
      syncSectionToServer('faqs', items);
    },
    [syncSectionToServer]
  );

  const saveSettings = useCallback(
    (nextSettings: SiteSettings) => {
      setSettingsState(nextSettings);
      if (typeof window !== 'undefined') {
        localStorage.setItem('ma_settings', JSON.stringify(nextSettings));
      }
      syncSectionToServer('settings', nextSettings);
    },
    [syncSectionToServer]
  );

  const saveAnalytics = useCallback(
    (nextAnalytics: AnalyticsData) => {
      const updated = { ...nextAnalytics, lastUpdated: new Date().toISOString() };
      setAnalyticsState(updated);
      if (typeof window !== 'undefined') {
        localStorage.setItem('adminAnalytics', JSON.stringify(updated));
        localStorage.setItem('analytics', JSON.stringify(updated));
      }
      syncSectionToServer('analytics', updated);
    },
    [syncSectionToServer]
  );

  const recordCvDownload = useCallback(() => {
    saveAnalytics({
      ...analytics,
      cvDownloads: (analytics.cvDownloads || 126) + 1,
    });
  }, [analytics, saveAnalytics]);

  const submitContactMessage = useCallback(
    (msg: Omit<ContactMessageItem, 'id' | 'createdAt'>) => {
      const nextMsg: ContactMessageItem = {
        ...msg,
        id: `msg_${Date.now()}`,
        createdAt: new Date().toISOString(),
        read: false,
      };
      const updated = [nextMsg, ...messages];
      setMessagesState(updated);
      if (typeof window !== 'undefined') {
        localStorage.setItem('ma_messages', JSON.stringify(updated));
      }
      syncSectionToServer('messages', updated);
    },
    [messages, syncSectionToServer]
  );

  const deleteContactMessage = useCallback(
    (id: string) => {
      const updated = messages.filter((m) => m.id !== id);
      setMessagesState(updated);
      if (typeof window !== 'undefined') {
        localStorage.setItem('ma_messages', JSON.stringify(updated));
      }
      syncSectionToServer('messages', updated);
    },
    [messages, syncSectionToServer]
  );

  const activeCv = cvs.find((c) => c.active) || cvs[0];
  const activeCvUrl = activeCv?.base64 || '/cv.pdf';

  return (
    <PortfolioContext.Provider
      value={{
        locale,
        setLocale,
        theme,
        setTheme,
        toggleTheme,
        projects,
        saveProjects,
        certifications,
        saveCertifications,
        education,
        saveEducation,
        cvs,
        saveCVs,
        activeCvUrl,
        recordCvDownload,
        testimonials,
        saveTestimonials,
        submitPublicTestimonial,
        skillCategories,
        saveSkillCategories,
        services,
        saveServices,
        faqs,
        saveFaqs,
        settings,
        saveSettings,
        analytics,
        saveAnalytics,
        messages,
        submitContactMessage,
        deleteContactMessage,
        experience: initialDataExperience,
        socialLinks: initialDataSocialLinks,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return ctx;
}
