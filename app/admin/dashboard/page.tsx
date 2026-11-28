'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  usePortfolio,
  ProjectItem,
  CertificationItem,
  EducationItem,
  TestimonialItem,
  ServiceItem,
  FAQItem,
  SkillCategoryItem,
  DEFAULT_PROJECT_COVERS,
} from '@/lib/portfolio-store';

type AdminTab =
  | 'overview'
  | 'projects'
  | 'certifications'
  | 'education'
  | 'cv'
  | 'testimonials'
  | 'skills'
  | 'services'
  | 'settings';

export default function AdminDashboardPage() {
  const router = useRouter();
  const {
    locale,
    setLocale,
    theme,
    toggleTheme,
    projects,
    saveProjects,
    certifications,
    saveCertifications,
    education,
    saveEducation,
    cvs,
    saveCVs,
    testimonials,
    saveTestimonials,
    skillCategories,
    saveSkillCategories,
    services,
    saveServices,
    faqs,
    saveFaqs,
    settings,
    saveSettings,
    analytics,
    messages,
    deleteContactMessage,
  } = usePortfolio();

  const isFr = locale === 'fr';
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Project Form State
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [showProjectForm, setShowProjectForm] = useState(false);

  // Certification Form State
  const [editingCert, setEditingCert] = useState<CertificationItem | null>(null);
  const [showCertForm, setShowCertForm] = useState(false);

  // Education Form State
  const [editingEdu, setEditingEdu] = useState<EducationItem | null>(null);
  const [showEduForm, setShowEduForm] = useState(false);

  // Testimonial Filter & Edit State
  const [testimonialFilter, setTestimonialFilter] = useState<
    'all' | 'pending' | 'approved' | 'rejected'
  >('all');
  const [editingTestimonial, setEditingTestimonial] = useState<TestimonialItem | null>(null);
  const [showTestimonialForm, setShowTestimonialForm] = useState(false);

  // Skills, Services, FAQ & Settings Form States
  const [skillsForm, setSkillsForm] = useState<SkillCategoryItem[]>(skillCategories);
  const [servicesForm, setServicesForm] = useState<ServiceItem[]>(services);
  const [faqsForm, setFaqsForm] = useState<FAQItem[]>(faqs);
  const [settingsForm, setSettingsForm] = useState(settings);
  const [adminAllowedEmails, setAdminAllowedEmails] = useState(
    'Mikealladoum@gmail.com, damlegend48@gmail.com'
  );
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [confirmAdminPassword, setConfirmAdminPassword] = useState('');

  useEffect(() => {
    setSkillsForm(skillCategories);
  }, [skillCategories]);

  useEffect(() => {
    setServicesForm(services);
  }, [services]);

  useEffect(() => {
    setFaqsForm(faqs);
  }, [faqs]);

  useEffect(() => {
    setSettingsForm(settings);
  }, [settings]);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  useEffect(() => {
    setMounted(true);
    const verifyAuth = async () => {
      try {
        const res = await fetch('/api/admin/auth', { method: 'GET' });
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated) return;
        }
      } catch {
        // Fallback to localStorage session
      }

      localStorage.removeItem('adminSession');
      router.push('/admin/login');
    };
    verifyAuth();
  }, [router]);

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth', { method: 'DELETE' });
    } catch {
      // ignore
    }
    localStorage.removeItem('adminSession');
    router.push('/admin/login');
  };

  if (!mounted) {
    return null;
  }

  const featuredProjectsCount = projects.filter((p) => p.featured).length;
  const pendingTestimonials = testimonials.filter((t) => t.status === 'pending');
  const activeCv = cvs.find((c) => c.active) || cvs[0];

  const navItems: { id: AdminTab; labelFr: string; labelEn: string; badge?: number }[] = [
    { id: 'overview', labelFr: 'Vue générale', labelEn: 'Overview' },
    { id: 'projects', labelFr: 'Projets', labelEn: 'Projects', badge: projects.length },
    {
      id: 'certifications',
      labelFr: 'Certifications',
      labelEn: 'Certifications',
      badge: certifications.length,
    },
    {
      id: 'education',
      labelFr: 'Diplômes & formations',
      labelEn: 'Diplomas & education',
      badge: education.length,
    },
    { id: 'cv', labelFr: 'CV / Resume', labelEn: 'CV / Resume' },
    {
      id: 'testimonials',
      labelFr: 'Témoignages',
      labelEn: 'Testimonials',
      badge: pendingTestimonials.length > 0 ? pendingTestimonials.length : undefined,
    },
    { id: 'skills', labelFr: 'Compétences', labelEn: 'Skills' },
    { id: 'services', labelFr: 'Services & FAQ', labelEn: 'Services & FAQ' },
    { id: 'settings', labelFr: 'Paramètres', labelEn: 'Settings' },
  ];

  // Helper CRUD functions wrapping saveProjects, saveCertifications, etc.
  const handleUpsertProject = (project: ProjectItem) => {
    const exists = projects.some((p) => p.id === project.id);
    const updated = exists
      ? projects.map((p) => (p.id === project.id ? project : p))
      : [project, ...projects];
    saveProjects(updated);
  };

  const handleRemoveProject = (id: number) => {
    saveProjects(projects.filter((p) => p.id !== id));
  };

  const handleUpsertCert = (cert: CertificationItem) => {
    const exists = certifications.some((c) => c.id === cert.id);
    const updated = exists
      ? certifications.map((c) => (c.id === cert.id ? cert : c))
      : [cert, ...certifications];
    saveCertifications(updated);
  };

  const handleRemoveCert = (id: number) => {
    saveCertifications(certifications.filter((c) => c.id !== id));
  };

  const handleUpsertEdu = (edu: EducationItem) => {
    const exists = education.some((e) => e.id === edu.id);
    const updated = exists
      ? education.map((e) => (e.id === edu.id ? edu : e))
      : [edu, ...education];
    saveEducation(updated);
  };

  const handleRemoveEdu = (id: number) => {
    saveEducation(education.filter((e) => e.id !== id));
  };

  const handleUpsertTestimonial = (item: TestimonialItem) => {
    const exists = testimonials.some((t) => String(t.id) === String(item.id));
    const updated = exists
      ? testimonials.map((t) => (String(t.id) === String(item.id) ? item : t))
      : [item, ...testimonials];
    saveTestimonials(updated);
  };

  const handleUpdateTestimonialStatus = (
    id: string | number,
    status: 'approved' | 'pending' | 'rejected'
  ) => {
    saveTestimonials(
      testimonials.map((t) => (String(t.id) === String(id) ? { ...t, status } : t))
    );
  };

  const handleRemoveTestimonial = (id: string | number) => {
    saveTestimonials(testimonials.filter((t) => String(t.id) !== String(id)));
  };

  const openNewProjectModal = () => {
    const nextId = Math.max(0, ...projects.map((p) => Number(p.id) || 0)) + 1;
    setEditingProject({
      id: nextId,
      title: '',
      description: '',
      descriptionFr: '',
      stack: ['Solidity', 'TypeScript'],
      tech: ['Solidity', 'TypeScript'],
      status: 'Completed',
      featured: true,
      github: 'https://github.com/MikeAlladoum',
      demo: 'https://',
      coverImage: DEFAULT_PROJECT_COVERS[1],
    });
    setShowProjectForm(true);
    setActiveTab('projects');
  };

  const handleImageFileUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
    onLoaded: (dataUrl: string) => void
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      notify(isFr ? 'Image trop volumineuse (max 4 Mo).' : 'Image too large (max 4 MB).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onLoaded(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCvFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      notify(isFr ? 'Le fichier CV dépasse 5 Mo.' : 'CV file exceeds 5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const newCv = {
          id: `cv-${Date.now()}`,
          filename: file.name,
          size: file.size,
          uploadDate: new Date().toISOString().split('T')[0],
          contentType: file.type || 'application/pdf',
          base64: reader.result,
          active: true,
        };
        const updated = [newCv, ...cvs.map((c) => ({ ...c, active: false }))];
        saveCVs(updated);
        notify(
          isFr
            ? `CV "${file.name}" téléversé et défini comme actif.`
            : `CV "${file.name}" uploaded and set as active.`
        );
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex min-h-screen bg-[#FCFCFA] text-[#171C24] dark:bg-[#12141A] dark:text-[#FCFCFA]">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-[10px] border border-[#B2E0C7]/50 bg-[#12141A] px-4 py-3 text-[13px] font-medium text-[#FCFCFA] shadow-xl">
          <span className="h-2 w-2 rounded-full bg-[#B2E0C7]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Sidebar Desktop & Mobile Drawer (Figma #3:123) */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[250px] flex-col justify-between bg-[#12141A] px-6 py-8 text-[#FCFCFA] transition-transform lg:static lg:translate-x-0 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="space-y-7">
          {/* Brand */}
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[15px] font-bold tracking-[-0.02em] text-[#FCFCFA]">
                MA. / STUDIO
              </div>
              <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B2E0C7]">
                ADMINISTRATION
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="rounded p-1 text-[#C7C9D4] lg:hidden text-xs font-semibold"
            >
              Fermer
            </button>
          </div>

          {/* 9 Navigation Modules (Figma #3:128) */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileSidebarOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-[8px] px-3 py-2.5 text-left text-[13px] transition ${
                    active
                      ? 'bg-[#292E3B] font-semibold text-[#FCFCFA]'
                      : 'font-medium text-[#C7C9D4] hover:bg-[#1F2129] hover:text-[#FCFCFA]'
                  }`}
                >
                  <span>{isFr ? item.labelFr : item.labelEn}</span>
                  {item.badge !== undefined && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        item.id === 'testimonials'
                          ? 'bg-[#B2E0C7] text-[#171C24]'
                          : 'bg-[#1F2129] text-[#C7C9D4]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Controls */}
        <div className="space-y-3 border-t border-[#2A2F3D] pt-5">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center rounded-[6px] border border-[#2A2F3D] bg-[#1F2129] p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setLocale('fr')}
                className={`rounded-[4px] px-2 py-0.5 ${
                  isFr ? 'bg-[#FCFCFA] text-[#171C24]' : 'text-[#C7C9D4]'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLocale('en')}
                className={`rounded-[4px] px-2 py-0.5 ${
                  !isFr ? 'bg-[#FCFCFA] text-[#171C24]' : 'text-[#C7C9D4]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-[6px] border border-[#2A2F3D] bg-[#1F2129] px-2.5 py-1 text-[11px] text-[#C7C9D4] hover:text-[#FCFCFA]"
            >
              {theme === 'dark' ? 'Clair' : 'Sombre'}
            </button>
          </div>

          <Link
            href="/"
            className="flex w-full items-center justify-between rounded-[8px] border border-[#2A2F3D] bg-[#1F2129] px-3 py-2 text-[12px] font-medium text-[#C7C9D4] transition hover:border-[#B2E0C7] hover:text-[#FCFCFA]"
          >
            <span>{isFr ? 'Voir le portfolio public' : 'View public portfolio'}</span>
            <span>↗</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center rounded-[8px] border border-red-500/30 bg-red-500/10 px-3 py-2 text-[12px] font-semibold text-red-300 transition hover:bg-red-500/20"
          >
            {isFr ? 'Se déconnecter' : 'Sign out'}
          </button>
        </div>
      </aside>

      {/* Main Content Area (Figma #3:138) */}
      <main className="flex-1 overflow-y-auto px-5 py-7 sm:px-9 sm:py-8">
        {/* Mobile Header */}
        <div className="mb-6 flex items-center justify-between lg:hidden">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(true)}
            className="rounded-[8px] border border-[#D6D9D4] bg-[#F2F2EB] px-3 py-2 text-xs font-semibold text-[#171C24] dark:border-[#2A2F3D] dark:bg-[#1F2129] dark:text-[#FCFCFA]"
          >
            Menu Studio
          </button>
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#4F66E8]">
            MA. / STUDIO
          </span>
        </div>

        {/* =========================================================
            TAB 1: OVERVIEW (Figma Frame #3:122)
           ========================================================= */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Topbar (#3:139) */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F66E8]">
                  {isFr ? 'TABLEAU DE BORD' : 'DASHBOARD'}
                </div>
                <h1 className="mt-1 text-[26px] font-bold tracking-[-0.03em]">
                  {isFr ? 'Vue générale' : 'Overview'}
                </h1>
              </div>

              <button
                type="button"
                onClick={openNewProjectModal}
                className="rounded-[8px] bg-[#171C24] px-4 py-2.5 text-[12px] font-semibold text-[#FCFCFA] transition hover:bg-[#4F66E8] dark:bg-[#FCFCFA] dark:text-[#171C24]"
              >
                {isFr ? '+ Nouveau projet' : '+ New project'}
              </button>
            </div>

            {/* 4 Metric Cards (#3:145) */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-[12px] border border-[#D6D9D4] bg-[#F2F2EB] p-5 dark:border-[#2A2F3D] dark:bg-[#1F2129]">
                <div className="text-[12px] font-medium text-[#616975] dark:text-[#C7C9D4]">
                  {isFr ? 'Projets' : 'Projects'}
                </div>
                <div className="mt-1.5 text-[28px] font-bold tracking-[-0.03em]">
                  {projects.length}
                </div>
                <div className="mt-1 text-[11px] text-[#4F66E8] dark:text-[#B2E0C7]">
                  {isFr
                    ? `${featuredProjectsCount} mis en avant`
                    : `${featuredProjectsCount} featured`}
                </div>
              </div>

              <div className="rounded-[12px] border border-[#D6D9D4] bg-[#F2F2EB] p-5 dark:border-[#2A2F3D] dark:bg-[#1F2129]">
                <div className="text-[12px] font-medium text-[#616975] dark:text-[#C7C9D4]">
                  {isFr ? 'Certificats' : 'Certificates'}
                </div>
                <div className="mt-1.5 text-[28px] font-bold tracking-[-0.03em]">
                  {certifications.length}
                </div>
                <div className="mt-1 text-[11px] text-[#4F66E8] dark:text-[#B2E0C7]">
                  {isFr ? 'Actifs et vérifiables' : 'Active & verifiable'}
                </div>
              </div>

              <div className="rounded-[12px] border border-[#D6D9D4] bg-[#F2F2EB] p-5 dark:border-[#2A2F3D] dark:bg-[#1F2129]">
                <div className="text-[12px] font-medium text-[#616975] dark:text-[#C7C9D4]">
                  {isFr ? 'Téléchargements CV' : 'CV Downloads'}
                </div>
                <div className="mt-1.5 text-[28px] font-bold tracking-[-0.03em]">
                  {analytics.cvDownloads}
                </div>
                <div className="mt-1 text-[11px] text-[#4F66E8] dark:text-[#B2E0C7]">
                  {isFr ? '+18% ce mois' : '+18% this month'}
                </div>
              </div>

              <div className="rounded-[12px] border border-[#D6D9D4] bg-[#F2F2EB] p-5 dark:border-[#2A2F3D] dark:bg-[#1F2129]">
                <div className="text-[12px] font-medium text-[#616975] dark:text-[#C7C9D4]">
                  {isFr ? 'Avis en attente' : 'Pending reviews'}
                </div>
                <div className="mt-1.5 text-[28px] font-bold tracking-[-0.03em]">
                  {pendingTestimonials.length}
                </div>
                <div className="mt-1 text-[11px] text-[#4F66E8] dark:text-[#B2E0C7]">
                  {pendingTestimonials.length > 0
                    ? isFr
                      ? 'Modération requise'
                      : 'Moderation required'
                    : isFr
                    ? 'Tous modérés'
                    : 'All moderated'}
                </div>
              </div>
            </div>

            {/* Recent Content Table (#3:146) */}
            <div className="rounded-[14px] border border-[#D6D9D4] bg-[#F2F2EB] p-6 dark:border-[#2A2F3D] dark:bg-[#1F2129]">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-[16px] font-bold">
                  {isFr ? 'Contenu récent' : 'Recent content'}
                </h2>
                <button
                  type="button"
                  onClick={openNewProjectModal}
                  className="rounded-[6px] border border-[#D6D9D4] bg-[#FCFCFA] px-3 py-1.5 text-[11px] font-semibold text-[#171C24] transition hover:border-[#4F66E8] dark:border-[#2A2F3D] dark:bg-[#12141A] dark:text-[#FCFCFA]"
                >
                  {isFr ? '+ Ajouter' : '+ Add'}
                </button>
              </div>

              <div className="space-y-3">
                {projects.slice(0, 3).map((project) => (
                  <div
                    key={project.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-[#D6D9D4] bg-[#FCFCFA] px-4 py-3.5 dark:border-[#2A2F3D] dark:bg-[#12141A]"
                  >
                    <div className="flex items-center gap-3.5">
                      <img
                        src={
                          project.coverImage ||
                          DEFAULT_PROJECT_COVERS[project.id] ||
                          DEFAULT_PROJECT_COVERS[1]
                        }
                        alt={project.title}
                        className="h-10 w-14 rounded-[6px] object-cover"
                      />
                      <div>
                        <div className="text-[14px] font-semibold">{project.title}</div>
                        <div className="mt-0.5 text-[12px] text-[#616975] dark:text-[#C7C9D4]">
                          {isFr ? 'Projet' : 'Project'} · {project.stack.slice(0, 3).join(' · ')} ·{' '}
                          {project.featured ? (isFr ? 'En vedette' : 'Featured') : project.status}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProject(project);
                        setShowProjectForm(true);
                        setActiveTab('projects');
                      }}
                      className="text-[12px] font-semibold text-[#4F66E8] hover:underline dark:text-[#B2E0C7]"
                    >
                      {isFr ? 'Modifier ↗' : 'Edit ↗'}
                    </button>
                  </div>
                ))}

                {certifications[0] && (
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-[#D6D9D4] bg-[#FCFCFA] px-4 py-3.5 dark:border-[#2A2F3D] dark:bg-[#12141A]">
                    <div>
                      <div className="text-[14px] font-semibold">{certifications[0].title}</div>
                      <div className="mt-0.5 text-[12px] text-[#616975] dark:text-[#C7C9D4]">
                        {isFr ? 'Certificat vérifié' : 'Verified certificate'} ·{' '}
                        {certifications[0].issuer} ({certifications[0].date})
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCert(certifications[0]);
                        setShowCertForm(true);
                        setActiveTab('certifications');
                      }}
                      className="text-[12px] font-semibold text-[#4F66E8] hover:underline dark:text-[#B2E0C7]"
                    >
                      {isFr ? 'Modifier ↗' : 'Edit ↗'}
                    </button>
                  </div>
                )}

                {pendingTestimonials[0] && (
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-[#D6D9D4] bg-[#FCFCFA] px-4 py-3.5 dark:border-[#2A2F3D] dark:bg-[#12141A]">
                    <div>
                      <div className="text-[14px] font-semibold">
                        {isFr ? 'Témoignage' : 'Testimonial'} — {pendingTestimonials[0].name}
                      </div>
                      <div className="mt-0.5 text-[12px] text-[#616975] dark:text-[#C7C9D4]">
                        {isFr
                          ? 'En attente de validation avant publication'
                          : 'Awaiting validation before publication'}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setTestimonialFilter('pending');
                        setActiveTab('testimonials');
                      }}
                      className="text-[12px] font-semibold text-[#4F66E8] hover:underline dark:text-[#B2E0C7]"
                    >
                      {isFr ? 'Modérer ↗' : 'Moderate ↗'}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Status Bar */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[12px] border border-[#D6D9D4] bg-[#F2F2EB] p-5 dark:border-[#2A2F3D] dark:bg-[#1F2129]">
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F66E8]">
                  {isFr ? 'LOCALISATION & DISPONIBILITÉ' : 'LOCATION & AVAILABILITY'}
                </div>
                <div className="mt-2 flex items-center gap-2 text-[14px] font-semibold">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      settings.available ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                  />
                  <span>
                    {isFr ? settings.locationFr : settings.locationEn} ·{' '}
                    {isFr ? settings.availabilityFr : settings.availabilityEn}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('settings')}
                  className="mt-3 text-[12px] font-semibold text-[#4F66E8] hover:underline dark:text-[#B2E0C7]"
                >
                  {isFr ? 'Mettre à jour dans Paramètres →' : 'Update in Settings →'}
                </button>
              </div>

              <div className="rounded-[12px] border border-[#D6D9D4] bg-[#F2F2EB] p-5 dark:border-[#2A2F3D] dark:bg-[#1F2129]">
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F66E8]">
                  {isFr ? 'CV ACTIF' : 'ACTIVE CV'}
                </div>
                <div className="mt-2 text-[14px] font-semibold">
                  {activeCv ? activeCv.filename : 'Mike-Alladoum-CV.pdf'}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('cv')}
                  className="mt-3 text-[12px] font-semibold text-[#4F66E8] hover:underline dark:text-[#B2E0C7]"
                >
                  {isFr ? 'Gérer les versions du CV →' : 'Manage CV versions →'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================
            TAB 2: PROJECTS CRUD + INDIVIDUAL COVER IMAGE (Figma #3:247 & #11:2)
           ========================================================= */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F66E8]">
                  {isFr ? 'GESTION DU PORTFOLIO' : 'PORTFOLIO MANAGEMENT'}
                </div>
                <h1 className="mt-1 text-[26px] font-bold tracking-[-0.03em]">
                  {isFr ? 'Projets & Images de couverture' : 'Projects & Cover Images'}
                </h1>
              </div>
              <button
                type="button"
                onClick={openNewProjectModal}
                className="rounded-[8px] bg-[#171C24] px-4 py-2.5 text-[12px] font-semibold text-[#FCFCFA] transition hover:bg-[#4F66E8] dark:bg-[#FCFCFA] dark:text-[#171C24]"
              >
                {isFr ? '+ Nouveau projet' : '+ New project'}
              </button>
            </div>

            {/* Project Editor Panel */}
            {showProjectForm && editingProject && (
              <div className="rounded-[16px] border border-[#4F66E8]/40 bg-[#F2F2EB] p-6 shadow-lg dark:bg-[#1F2129]">
                <div className="mb-5 flex items-center justify-between border-b border-[#D6D9D4] pb-4 dark:border-[#2A2F3D]">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F66E8]">
                      {isFr ? 'ÉDITEUR DE PROJET' : 'PROJECT EDITOR'}
                    </span>
                    <h2 className="text-[18px] font-bold">
                      {editingProject.title || (isFr ? 'Nouveau projet' : 'New project')}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowProjectForm(false);
                      setEditingProject(null);
                    }}
                    className="rounded-[6px] px-2.5 py-1 text-xs font-semibold text-[#616975] hover:text-[#171C24] dark:text-[#C7C9D4]"
                  >
                    {isFr ? 'Fermer' : 'Close'}
                  </button>
                </div>

                <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                  {/* Left Column: Project Details */}
                  <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[12px] font-semibold">
                          {isFr ? 'Titre du projet *' : 'Project title *'}
                        </label>
                        <input
                          type="text"
                          value={editingProject.title}
                          onChange={(e) =>
                            setEditingProject({ ...editingProject, title: e.target.value })
                          }
                          placeholder="Ex: KOYA Protocol"
                          className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] outline-none focus:border-[#4F66E8] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-[12px] font-semibold">
                          {isFr ? 'Statut' : 'Status'}
                        </label>
                        <select
                          value={editingProject.status}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject,
                              status: e.target.value,
                            })
                          }
                          className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] outline-none focus:border-[#4F66E8] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                        >
                          <option value="Completed">Completed / Production</option>
                          <option value="In Progress">In Progress / Beta</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-[12px] font-semibold">
                        {isFr ? 'Description (Français)' : 'Description (French)'}
                      </label>
                      <textarea
                        rows={3}
                        value={editingProject.descriptionFr || editingProject.description}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            descriptionFr: e.target.value,
                            description: editingProject.description || e.target.value,
                          })
                        }
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] outline-none focus:border-[#4F66E8] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[12px] font-semibold">
                        {isFr ? 'Description (Anglais)' : 'Description (English)'}
                      </label>
                      <textarea
                        rows={2}
                        value={editingProject.description}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, description: e.target.value })
                        }
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] outline-none focus:border-[#4F66E8] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[12px] font-semibold">
                        {isFr
                          ? 'Technologies (séparées par des virgules)'
                          : 'Tech stack (comma-separated)'}
                      </label>
                      <input
                        type="text"
                        value={editingProject.stack.join(', ')}
                        onChange={(e) => {
                          const arr = e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean);
                          setEditingProject({
                            ...editingProject,
                            stack: arr,
                            tech: arr,
                          });
                        }}
                        placeholder="Solidity, Hardhat, Next.js, TypeScript"
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] outline-none focus:border-[#4F66E8] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[12px] font-semibold">GitHub URL</label>
                        <input
                          type="url"
                          value={editingProject.github || ''}
                          onChange={(e) =>
                            setEditingProject({ ...editingProject, github: e.target.value })
                          }
                          className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] outline-none focus:border-[#4F66E8] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[12px] font-semibold">
                          Live Demo URL
                        </label>
                        <input
                          type="url"
                          value={editingProject.demo || editingProject.live || ''}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject,
                              demo: e.target.value,
                              live: e.target.value,
                            })
                          }
                          className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] outline-none focus:border-[#4F66E8] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-6 pt-1">
                      <label className="inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium">
                        <input
                          type="checkbox"
                          checked={editingProject.featured}
                          onChange={(e) =>
                            setEditingProject({ ...editingProject, featured: e.target.checked })
                          }
                          className="h-4 w-4 accent-[#4F66E8]"
                        />
                        <span>{isFr ? 'Mettre en avant (Featured)' : 'Featured project'}</span>
                      </label>
                    </div>
                  </div>

                  {/* Right Column: Individual Project Cover Image Manager (Figma #11:2) */}
                  <div className="space-y-4 rounded-[12px] border border-[#D6D9D4] bg-[#FCFCFA] p-4 dark:border-[#2A2F3D] dark:bg-[#12141A]">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F66E8] dark:text-[#B2E0C7]">
                        {isFr ? 'IMAGE DE COUVERTURE DU PROJET' : 'PROJECT COVER IMAGE'}
                      </span>
                      <span className="text-[11px] text-[#616975] dark:text-[#C7C9D4]">
                        16:9 · 172px crop
                      </span>
                    </div>

                    {/* Live Preview with Readability Overlay */}
                    <div className="relative h-[172px] w-full overflow-hidden rounded-[10px] border border-[#2A2F3D] bg-[#161922]">
                      {editingProject.coverImage ? (
                        <img
                          src={editingProject.coverImage}
                          alt="Cover preview"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs text-[#C7C9D4]">
                          {isFr ? 'Aucune image (Fallback actif)' : 'No cover image (Fallback active)'}
                        </div>
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12141A] via-[#12141A]/35 to-transparent" />
                      <div className="absolute left-3 top-3 rounded-[6px] bg-[#12141A]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#B2E0C7]">
                        {editingProject.status}
                      </div>
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-[#FCFCFA]">
                        <span className="truncate font-semibold">
                          {editingProject.title || (isFr ? 'Aperçu de la carte' : 'Card preview')}
                        </span>
                        <span className="text-[10px] text-[#B2E0C7]">
                          {isFr ? 'Overlay actif' : 'Overlay active'}
                        </span>
                      </div>
                    </div>

                    {/* Upload & URL Controls */}
                    <div className="space-y-3">
                      <div>
                        <label className="mb-1 block text-[11px] font-semibold text-[#616975] dark:text-[#C7C9D4]">
                          {isFr
                            ? 'Téléverser une image (PNG, JPG, WebP, SVG)'
                            : 'Upload cover image (PNG, JPG, WebP, SVG)'}
                        </label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            handleImageFileUpload(e, (dataUrl) =>
                              setEditingProject({ ...editingProject, coverImage: dataUrl })
                            )
                          }
                          className="w-full text-[12px] file:mr-3 file:rounded-[6px] file:border-0 file:bg-[#171C24] file:px-3 file:py-1.5 file:text-[11px] file:font-semibold file:text-[#FCFCFA] hover:file:bg-[#4F66E8] dark:file:bg-[#292E3B]"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] font-semibold text-[#616975] dark:text-[#C7C9D4]">
                          {isFr ? 'Ou URL de l’image' : 'Or Image URL'}
                        </label>
                        <input
                          type="text"
                          value={editingProject.coverImage || ''}
                          onChange={(e) =>
                            setEditingProject({ ...editingProject, coverImage: e.target.value })
                          }
                          placeholder="https://... ou data:image/..."
                          className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#F2F2EB] px-3 py-2 text-[12px] outline-none focus:border-[#4F66E8] dark:border-[#2A2F3D] dark:bg-[#1F2129]"
                        />
                      </div>

                      {/* Quick Presets & Remove */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <div className="flex flex-wrap gap-1.5">
                          {Object.entries(DEFAULT_PROJECT_COVERS).map(([key, url], idx) => (
                            <button
                              key={key}
                              type="button"
                              onClick={() =>
                                setEditingProject({ ...editingProject, coverImage: url })
                              }
                              className="rounded-[6px] border border-[#D6D9D4] px-2 py-1 text-[10px] font-medium hover:border-[#4F66E8] dark:border-[#2A2F3D]"
                            >
                              Preset {idx + 1}
                            </button>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setEditingProject({ ...editingProject, coverImage: null })
                          }
                          className="text-[11px] font-semibold text-red-500 hover:underline"
                        >
                          {isFr ? 'Retirer l’image' : 'Remove image'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end gap-3 border-t border-[#D6D9D4] pt-4 dark:border-[#2A2F3D]">
                  <button
                    type="button"
                    onClick={() => {
                      setShowProjectForm(false);
                      setEditingProject(null);
                    }}
                    className="rounded-[8px] border border-[#D6D9D4] px-4 py-2 text-[12px] font-semibold dark:border-[#2A2F3D]"
                  >
                    {isFr ? 'Annuler' : 'Cancel'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!editingProject.title.trim()) {
                        notify(isFr ? 'Veuillez saisir un titre.' : 'Please enter a title.');
                        return;
                      }
                      handleUpsertProject(editingProject);
                      setShowProjectForm(false);
                      setEditingProject(null);
                      notify(
                        isFr
                          ? 'Projet et image de couverture enregistrés.'
                          : 'Project and cover image saved.'
                      );
                    }}
                    className="rounded-[8px] bg-[#4F66E8] px-5 py-2 text-[12px] font-semibold text-[#FCFCFA] transition hover:brightness-110"
                  >
                    {isFr ? 'Enregistrer le projet' : 'Save project'}
                  </button>
                </div>
              </div>
            )}

            {/* Projects Grid */}
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => {
                const cover =
                  project.coverImage ||
                  DEFAULT_PROJECT_COVERS[project.id] ||
                  DEFAULT_PROJECT_COVERS[1];
                return (
                  <div
                    key={project.id}
                    className="flex flex-col justify-between overflow-hidden rounded-[14px] border border-[#D6D9D4] bg-[#F2F2EB] dark:border-[#2A2F3D] dark:bg-[#1F2129]"
                  >
                    <div>
                      <div className="relative h-[160px] w-full overflow-hidden bg-[#12141A]">
                        <img
                          src={cover}
                          alt={project.title}
                          className="h-full w-full object-cover"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12141A] via-[#12141A]/30 to-transparent" />
                        <div className="absolute left-3 top-3 flex gap-2">
                          <span className="rounded-[6px] bg-[#12141A]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#B2E0C7]">
                            {project.status}
                          </span>
                          {project.featured && (
                            <span className="rounded-[6px] bg-[#4F66E8] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#FCFCFA]">
                              {isFr ? 'Vedette' : 'Featured'}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="p-5">
                        <h3 className="text-[17px] font-bold">{project.title}</h3>
                        <p className="mt-2 line-clamp-2 text-[13px] text-[#616975] dark:text-[#C7C9D4]">
                          {isFr
                            ? project.descriptionFr || project.description
                            : project.description}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-[6px] border border-[#D6D9D4] bg-[#FCFCFA] px-2 py-0.5 text-[11px] font-medium dark:border-[#2A2F3D] dark:bg-[#12141A]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#D6D9D4] px-5 py-3.5 text-[12px] dark:border-[#2A2F3D]">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProject(project);
                          setShowProjectForm(true);
                        }}
                        className="font-semibold text-[#4F66E8] hover:underline dark:text-[#B2E0C7]"
                      >
                        {isFr ? 'Modifier / Image ↗' : 'Edit / Cover ↗'}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          handleRemoveProject(project.id);
                          notify(isFr ? 'Projet supprimé.' : 'Project deleted.');
                        }}
                        className="font-semibold text-red-500 hover:underline"
                      >
                        {isFr ? 'Supprimer' : 'Delete'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* =========================================================
            TAB 3: CERTIFICATIONS & ATTESTATIONS (Figma #3:294)
           ========================================================= */}
        {activeTab === 'certifications' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F66E8]">
                  {isFr ? 'CRÉDENTIALS VÉRIFIABLES' : 'VERIFIABLE CREDENTIALS'}
                </div>
                <h1 className="mt-1 text-[26px] font-bold tracking-[-0.03em]">
                  {isFr ? 'Certifications & Attestations' : 'Certifications & Attestations'}
                </h1>
              </div>

              <button
                type="button"
                onClick={() => {
                  const nextId =
                    Math.max(0, ...certifications.map((c) => Number(c.id) || 0)) + 1;
                  setEditingCert({
                    id: nextId,
                    title: '',
                    issuer: '',
                    date: new Date().getFullYear().toString(),
                    year: new Date().getFullYear(),
                    description: '',
                    category: 'certification',
                    url: 'https://',
                    documentUrl: '',
                    imageUrl: null,
                  });
                  setShowCertForm(true);
                }}
                className="rounded-[8px] bg-[#171C24] px-4 py-2.5 text-[12px] font-semibold text-[#FCFCFA] transition hover:bg-[#4F66E8] dark:bg-[#FCFCFA] dark:text-[#171C24]"
              >
                {isFr ? '+ Ajouter un certificat' : '+ Add certificate'}
              </button>
            </div>

            {showCertForm && editingCert && (
              <div className="rounded-[14px] border border-[#4F66E8]/40 bg-[#F2F2EB] p-6 shadow-lg dark:bg-[#1F2129]">
                <div className="mb-4 flex items-center justify-between border-b border-[#D6D9D4] pb-3 dark:border-[#2A2F3D]">
                  <h2 className="text-[17px] font-bold">
                    {editingCert.title || (isFr ? 'Nouvelle certification' : 'New certification')}
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setShowCertForm(false);
                      setEditingCert(null);
                    }}
                    className="text-xs font-semibold text-[#616975] hover:text-[#171C24] dark:text-[#C7C9D4]"
                  >
                    {isFr ? 'Fermer' : 'Close'}
                  </button>
                </div>

                <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold">
                        {isFr ? 'Titre *' : 'Title *'}
                      </label>
                      <input
                        type="text"
                        value={editingCert.title}
                        onChange={(e) => setEditingCert({ ...editingCert, title: e.target.value })}
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold">
                        {isFr ? 'Organisme émetteur *' : 'Issuing organization *'}
                      </label>
                      <input
                        type="text"
                        value={editingCert.issuer}
                        onChange={(e) =>
                          setEditingCert({
                            ...editingCert,
                            issuer: e.target.value,
                            organization: e.target.value,
                          })
                        }
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold">
                        {isFr ? 'Année / Date' : 'Year / Date'}
                      </label>
                      <input
                        type="text"
                        value={editingCert.date}
                        onChange={(e) =>
                          setEditingCert({
                            ...editingCert,
                            date: e.target.value,
                            year: parseInt(e.target.value, 10) || 2024,
                          })
                        }
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold">
                        {isFr ? 'Catégorie' : 'Category'}
                      </label>
                      <select
                        value={editingCert.category || 'certification'}
                        onChange={(e) =>
                          setEditingCert({
                            ...editingCert,
                            category: e.target.value as 'certification' | 'attestation',
                          })
                        }
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      >
                        <option value="certification">Certification</option>
                        <option value="attestation">Attestation</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-[12px] font-semibold">
                        {isFr ? 'Description' : 'Description'}
                      </label>
                      <textarea
                        rows={2}
                        value={editingCert.description || ''}
                        onChange={(e) =>
                          setEditingCert({ ...editingCert, description: e.target.value })
                        }
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold">
                        {isFr ? 'Lien de vérification (URL)' : 'Verification URL'}
                      </label>
                      <input
                        type="url"
                        value={editingCert.url || ''}
                        onChange={(e) => setEditingCert({ ...editingCert, url: e.target.value })}
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold">
                        {isFr ? 'URL du document PDF' : 'PDF Document URL'}
                      </label>
                      <input
                        type="text"
                        value={editingCert.documentUrl || ''}
                        onChange={(e) =>
                          setEditingCert({ ...editingCert, documentUrl: e.target.value })
                        }
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>
                  </div>

                  {/* Right Column: Certificate / Attestation Image Upload & Preview */}
                  <div className="space-y-3 rounded-[12px] border border-[#D6D9D4] bg-[#FCFCFA] p-4 dark:border-[#2A2F3D] dark:bg-[#12141A]">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F66E8] dark:text-[#B2E0C7]">
                        {isFr ? 'IMAGE DU CERTIFICAT / ATTESTATION' : 'CERTIFICATE IMAGE'}
                      </span>
                    </div>

                    <div className="relative h-[160px] w-full overflow-hidden rounded-[10px] border border-[#2A2F3D] bg-[#161922]">
                      {editingCert.imageUrl ? (
                        <img
                          src={editingCert.imageUrl}
                          alt="Aperçu du certificat"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs text-[#C7C9D4]">
                          {isFr ? 'Aucune image (aperçu auto par défaut)' : 'No custom image yet'}
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-[#616975] dark:text-[#C7C9D4]">
                        {isFr
                          ? 'Téléverser une image (PNG, JPG, WebP, SVG)'
                          : 'Upload image (PNG, JPG, WebP, SVG)'}
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleImageFileUpload(e, (dataUrl) =>
                            setEditingCert({ ...editingCert, imageUrl: dataUrl })
                          )
                        }
                        className="w-full text-[12px] file:mr-3 file:rounded-[6px] file:border-0 file:bg-[#171C24] file:px-3 file:py-1.5 file:text-[11px] file:font-semibold file:text-[#FCFCFA] hover:file:bg-[#4F66E8] dark:file:bg-[#292E3B]"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-[#616975] dark:text-[#C7C9D4]">
                        {isFr ? 'Ou URL de l’image' : 'Or Image URL'}
                      </label>
                      <input
                        type="text"
                        value={editingCert.imageUrl || ''}
                        onChange={(e) =>
                          setEditingCert({ ...editingCert, imageUrl: e.target.value })
                        }
                        placeholder="https://... ou data:image/..."
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#F2F2EB] px-3 py-2 text-[12px] outline-none focus:border-[#4F66E8] dark:border-[#2A2F3D] dark:bg-[#1F2129]"
                      />
                    </div>

                    {editingCert.imageUrl && (
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => setEditingCert({ ...editingCert, imageUrl: null })}
                          className="text-[11px] font-semibold text-red-500 hover:underline"
                        >
                          {isFr ? 'Retirer l’image' : 'Remove image'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex justify-end gap-3 border-t border-[#D6D9D4] pt-4 dark:border-[#2A2F3D]">
                  <button
                    type="button"
                    onClick={() => {
                      setShowCertForm(false);
                      setEditingCert(null);
                    }}
                    className="rounded-[8px] border border-[#D6D9D4] px-4 py-2 text-[12px] font-semibold dark:border-[#2A2F3D]"
                  >
                    {isFr ? 'Annuler' : 'Cancel'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!editingCert.title.trim()) {
                        notify(isFr ? 'Veuillez saisir un titre.' : 'Please enter a title.');
                        return;
                      }
                      handleUpsertCert(editingCert);
                      setShowCertForm(false);
                      setEditingCert(null);
                      notify(
                        isFr
                          ? 'Certification et image enregistrées avec succès.'
                          : 'Certification and image saved.'
                      );
                    }}
                    className="rounded-[8px] bg-[#4F66E8] px-5 py-2 text-[12px] font-semibold text-[#FCFCFA]"
                  >
                    {isFr ? 'Enregistrer la certification' : 'Save certification'}
                  </button>
                </div>
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col justify-between overflow-hidden rounded-[12px] border border-[#D6D9D4] bg-[#F2F2EB] dark:border-[#2A2F3D] dark:bg-[#1F2129]"
                >
                  <div>
                    <div className="relative h-[145px] w-full overflow-hidden bg-[#12141A]">
                      {cert.imageUrl ? (
                        <img
                          src={cert.imageUrl}
                          alt={cert.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs font-mono font-bold tracking-widest text-[#B2E0C7]">
                          {cert.badge || 'CERT'}
                        </div>
                      )}
                      <span className="absolute left-3 top-3 rounded-[6px] bg-[#12141A]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#B2E0C7]">
                        {cert.category === 'attestation' ? 'Attestation' : 'Certification'}
                      </span>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4F66E8] dark:text-[#B2E0C7]">
                        <span>{cert.issuer}</span>
                        <span>{cert.date || cert.year}</span>
                      </div>
                      <h3 className="mt-2 text-[16px] font-bold">{cert.title}</h3>
                      <p className="mt-1 text-[13px] text-[#616975] dark:text-[#C7C9D4]">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#D6D9D4] px-5 py-3.5 text-[12px] dark:border-[#2A2F3D]">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCert(cert);
                        setShowCertForm(true);
                      }}
                      className="font-semibold text-[#4F66E8] hover:underline dark:text-[#B2E0C7]"
                    >
                      {isFr ? 'Modifier / Image ↗' : 'Edit / Image ↗'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleRemoveCert(cert.id);
                        notify(isFr ? 'Certification supprimée.' : 'Certification deleted.');
                      }}
                      className="font-semibold text-red-500 hover:underline"
                    >
                      {isFr ? 'Supprimer' : 'Delete'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =========================================================
            TAB 4: DIPLOMAS & EDUCATION
           ========================================================= */}
        {activeTab === 'education' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F66E8]">
                  {isFr ? 'PARCOURS ACADÉMIQUE' : 'ACADEMIC BACKGROUND'}
                </div>
                <h1 className="mt-1 text-[26px] font-bold tracking-[-0.03em]">
                  {isFr ? 'Diplômes & Formations' : 'Diplomas & Education'}
                </h1>
              </div>
              <button
                type="button"
                onClick={() => {
                  const nextId = Math.max(0, ...education.map((e) => Number(e.id) || 0)) + 1;
                  setEditingEdu({
                    id: nextId,
                    title: '',
                    institution: '',
                    startYear: 2022,
                    endYear: '2025',
                    description: '',
                    documentUrl: '',
                    imageUrl: null,
                  });
                  setShowEduForm(true);
                }}
                className="rounded-[8px] bg-[#171C24] px-4 py-2.5 text-[12px] font-semibold text-[#FCFCFA] dark:bg-[#FCFCFA] dark:text-[#171C24]"
              >
                {isFr ? '+ Ajouter un diplôme / formation' : '+ Add diploma / program'}
              </button>
            </div>

            {showEduForm && editingEdu && (
              <div className="rounded-[14px] border border-[#4F66E8]/40 bg-[#F2F2EB] p-6 shadow-lg dark:bg-[#1F2129]">
                <div className="mb-4 flex items-center justify-between border-b border-[#D6D9D4] pb-3 dark:border-[#2A2F3D]">
                  <h2 className="text-[17px] font-bold">
                    {editingEdu.title ||
                      (isFr ? 'Nouveau diplôme / formation' : 'New diploma / program')}
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setShowEduForm(false);
                      setEditingEdu(null);
                    }}
                    className="text-xs font-semibold text-[#616975] hover:text-[#171C24] dark:text-[#C7C9D4]"
                  >
                    {isFr ? 'Fermer' : 'Close'}
                  </button>
                </div>

                <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold">
                        {isFr ? 'Diplôme / Formation *' : 'Degree / Program *'}
                      </label>
                      <input
                        type="text"
                        value={editingEdu.title}
                        onChange={(e) => setEditingEdu({ ...editingEdu, title: e.target.value })}
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold">
                        {isFr ? 'Établissement *' : 'Institution *'}
                      </label>
                      <input
                        type="text"
                        value={editingEdu.institution}
                        onChange={(e) =>
                          setEditingEdu({ ...editingEdu, institution: e.target.value })
                        }
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold">
                        {isFr ? 'Année de début' : 'Start year'}
                      </label>
                      <input
                        type="number"
                        value={editingEdu.startYear}
                        onChange={(e) =>
                          setEditingEdu({
                            ...editingEdu,
                            startYear: parseInt(e.target.value, 10) || 2022,
                          })
                        }
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold">
                        {isFr ? 'Année de fin' : 'End year'}
                      </label>
                      <input
                        type="text"
                        value={editingEdu.endYear}
                        onChange={(e) => setEditingEdu({ ...editingEdu, endYear: e.target.value })}
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-[12px] font-semibold">
                        {isFr ? 'Description' : 'Description'}
                      </label>
                      <textarea
                        rows={2}
                        value={editingEdu.description}
                        onChange={(e) =>
                          setEditingEdu({ ...editingEdu, description: e.target.value })
                        }
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-[12px] font-semibold">
                        {isFr ? 'URL du document / justificatif (PDF ou lien)' : 'Document URL'}
                      </label>
                      <input
                        type="text"
                        value={editingEdu.documentUrl || ''}
                        onChange={(e) =>
                          setEditingEdu({ ...editingEdu, documentUrl: e.target.value })
                        }
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>
                  </div>

                  {/* Right Column: Diploma / Education Image Upload & Preview */}
                  <div className="space-y-3 rounded-[12px] border border-[#D6D9D4] bg-[#FCFCFA] p-4 dark:border-[#2A2F3D] dark:bg-[#12141A]">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F66E8] dark:text-[#B2E0C7]">
                        {isFr ? 'IMAGE DU DIPLÔME / FORMATION' : 'DIPLOMA / PROGRAM IMAGE'}
                      </span>
                    </div>

                    <div className="relative h-[160px] w-full overflow-hidden rounded-[10px] border border-[#2A2F3D] bg-[#161922]">
                      {editingEdu.imageUrl ? (
                        <img
                          src={editingEdu.imageUrl}
                          alt="Aperçu du diplôme"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs text-[#C7C9D4]">
                          {isFr ? 'Aucune image (aperçu auto par défaut)' : 'No custom image yet'}
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-[#616975] dark:text-[#C7C9D4]">
                        {isFr
                          ? 'Téléverser une image (PNG, JPG, WebP, SVG)'
                          : 'Upload image (PNG, JPG, WebP, SVG)'}
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleImageFileUpload(e, (dataUrl) =>
                            setEditingEdu({ ...editingEdu, imageUrl: dataUrl })
                          )
                        }
                        className="w-full text-[12px] file:mr-3 file:rounded-[6px] file:border-0 file:bg-[#171C24] file:px-3 file:py-1.5 file:text-[11px] file:font-semibold file:text-[#FCFCFA] hover:file:bg-[#4F66E8] dark:file:bg-[#292E3B]"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-[#616975] dark:text-[#C7C9D4]">
                        {isFr ? 'Ou URL de l’image' : 'Or Image URL'}
                      </label>
                      <input
                        type="text"
                        value={editingEdu.imageUrl || ''}
                        onChange={(e) =>
                          setEditingEdu({ ...editingEdu, imageUrl: e.target.value })
                        }
                        placeholder="https://... ou data:image/..."
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#F2F2EB] px-3 py-2 text-[12px] outline-none focus:border-[#4F66E8] dark:border-[#2A2F3D] dark:bg-[#1F2129]"
                      />
                    </div>

                    {editingEdu.imageUrl && (
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => setEditingEdu({ ...editingEdu, imageUrl: null })}
                          className="text-[11px] font-semibold text-red-500 hover:underline"
                        >
                          {isFr ? 'Retirer l’image' : 'Remove image'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex justify-end gap-3 border-t border-[#D6D9D4] pt-4 dark:border-[#2A2F3D]">
                  <button
                    type="button"
                    onClick={() => {
                      setShowEduForm(false);
                      setEditingEdu(null);
                    }}
                    className="rounded-[8px] border border-[#D6D9D4] px-4 py-2 text-[12px] font-semibold dark:border-[#2A2F3D]"
                  >
                    {isFr ? 'Annuler' : 'Cancel'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!editingEdu.title.trim()) {
                        notify(isFr ? 'Veuillez saisir un intitulé.' : 'Please enter a title.');
                        return;
                      }
                      handleUpsertEdu(editingEdu);
                      setShowEduForm(false);
                      setEditingEdu(null);
                      notify(
                        isFr
                          ? 'Diplôme / formation et image enregistrés avec succès.'
                          : 'Diploma / program and image saved.'
                      );
                    }}
                    className="rounded-[8px] bg-[#4F66E8] px-5 py-2 text-[12px] font-semibold text-[#FCFCFA]"
                  >
                    {isFr ? 'Enregistrer le diplôme / formation' : 'Save diploma / program'}
                  </button>
                </div>
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-col justify-between overflow-hidden rounded-[12px] border border-[#D6D9D4] bg-[#F2F2EB] dark:border-[#2A2F3D] dark:bg-[#1F2129]"
                >
                  <div>
                    <div className="relative h-[145px] w-full overflow-hidden bg-[#12141A]">
                      {edu.imageUrl ? (
                        <img
                          src={edu.imageUrl}
                          alt={edu.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-3xl">
                          EDU
                        </div>
                      )}
                      <span className="absolute left-3 top-3 rounded-[6px] bg-[#12141A]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#B2E0C7]">
                        {edu.startYear} — {edu.endYear}
                      </span>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4F66E8] dark:text-[#B2E0C7]">
                        <span>{edu.institution}</span>
                        <span>
                          {edu.startYear} — {edu.endYear}
                        </span>
                      </div>
                      <h3 className="mt-2 text-[16px] font-bold">{edu.title}</h3>
                      <p className="mt-1 text-[13px] text-[#616975] dark:text-[#C7C9D4]">
                        {edu.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#D6D9D4] px-5 py-3.5 text-[12px] dark:border-[#2A2F3D]">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingEdu(edu);
                        setShowEduForm(true);
                      }}
                      className="font-semibold text-[#4F66E8] hover:underline dark:text-[#B2E0C7]"
                    >
                      {isFr ? 'Modifier / Image ↗' : 'Edit / Image ↗'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleRemoveEdu(edu.id);
                        notify(isFr ? 'Diplôme supprimé.' : 'Diploma deleted.');
                      }}
                      className="font-semibold text-red-500 hover:underline"
                    >
                      {isFr ? 'Supprimer' : 'Delete'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =========================================================
            TAB 5: CV / RESUME MANAGEMENT
           ========================================================= */}
        {activeTab === 'cv' && (
          <div className="space-y-6">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F66E8]">
                {isFr ? 'GESTION DU CV' : 'RESUME MANAGEMENT'}
              </div>
              <h1 className="mt-1 text-[26px] font-bold tracking-[-0.03em]">
                {isFr ? 'CV / Resume & Téléchargements' : 'CV / Resume & Downloads'}
              </h1>
            </div>

            <div className="rounded-[14px] border border-[#D6D9D4] bg-[#F2F2EB] p-6 dark:border-[#2A2F3D] dark:bg-[#1F2129]">
              <h2 className="text-[16px] font-bold">
                {isFr ? 'Téléverser une nouvelle version du CV' : 'Upload a new CV version'}
              </h2>
              <p className="mt-1 text-[13px] text-[#616975] dark:text-[#C7C9D4]">
                {isFr
                  ? 'Formats acceptés : PDF, DOC, DOCX (max 5 Mo). Le nouveau CV sera automatiquement défini comme actif sur le bouton "Télécharger mon CV ↓" du portfolio.'
                  : 'Accepted formats: PDF, DOC, DOCX (max 5 MB). The uploaded CV will automatically be set as active on the public portfolio.'}
              </p>
              <div className="mt-4">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleCvFileUpload}
                  className="text-[13px] file:mr-4 file:rounded-[8px] file:border-0 file:bg-[#171C24] file:px-4 file:py-2.5 file:text-[12px] file:font-semibold file:text-[#FCFCFA] hover:file:bg-[#4F66E8] dark:file:bg-[#FCFCFA] dark:file:text-[#171C24]"
                />
              </div>
            </div>

            <div className="space-y-3">
              {cvs.length === 0 && (
                <div className="rounded-[12px] border border-[#D6D9D4] bg-[#F2F2EB] p-5 text-[13px] dark:border-[#2A2F3D] dark:bg-[#1F2129]">
                  {isFr
                    ? 'CV par défaut actif : /assets/cv/resume.pdf. Téléversez un fichier ci-dessus pour le remplacer.'
                    : 'Default CV active: /assets/cv/resume.pdf. Upload a file above to replace it.'}
                </div>
              )}

              {cvs.map((cv) => (
                <div
                  key={cv.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-[#D6D9D4] bg-[#F2F2EB] p-5 dark:border-[#2A2F3D] dark:bg-[#1F2129]"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-[15px] font-bold">{cv.filename}</span>
                      {cv.active && (
                        <span className="rounded-full bg-[#B2E0C7] px-2.5 py-0.5 text-[10px] font-semibold uppercase text-[#171C24]">
                          {isFr ? 'Actif' : 'Active'}
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-[12px] text-[#616975] dark:text-[#C7C9D4]">
                      {cv.uploadDate} · {(cv.size / 1024).toFixed(0)} KB
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-[12px]">
                    {!cv.active && (
                      <button
                        type="button"
                        onClick={() => {
                          saveCVs(cvs.map((c) => ({ ...c, active: c.id === cv.id })));
                          notify(isFr ? 'CV défini comme actif.' : 'CV set as active.');
                        }}
                        className="rounded-[6px] border border-[#4F66E8] px-3 py-1.5 font-semibold text-[#4F66E8]"
                      >
                        {isFr ? 'Définir actif' : 'Set active'}
                      </button>
                    )}
                    <a
                      href={cv.base64 || '/assets/cv/resume.pdf'}
                      download={cv.filename}
                      className="rounded-[6px] bg-[#171C24] px-3 py-1.5 font-semibold text-[#FCFCFA] dark:bg-[#292E3B]"
                    >
                      {isFr ? 'Télécharger ↓' : 'Download ↓'}
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        saveCVs(cvs.filter((c) => c.id !== cv.id));
                        notify(isFr ? 'Version supprimée.' : 'Version deleted.');
                      }}
                      className="font-semibold text-red-500 hover:underline"
                    >
                      {isFr ? 'Supprimer' : 'Delete'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =========================================================
            TAB 6: TESTIMONIALS MODERATION (Figma #3:294)
           ========================================================= */}
        {activeTab === 'testimonials' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F66E8]">
                  {isFr ? 'MODÉRATION DES AVIS' : 'REVIEWS MODERATION'}
                </div>
                <h1 className="mt-1 text-[26px] font-bold tracking-[-0.03em]">
                  {isFr ? 'Témoignages & Recommandations' : 'Testimonials & Endorsements'}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(['all', 'pending', 'approved', 'rejected'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setTestimonialFilter(status)}
                    className={`rounded-[8px] px-3 py-1.5 text-[12px] font-semibold transition ${
                      testimonialFilter === status
                        ? 'bg-[#171C24] text-[#FCFCFA] dark:bg-[#FCFCFA] dark:text-[#171C24]'
                        : 'border border-[#D6D9D4] bg-[#F2F2EB] text-[#616975] dark:border-[#2A2F3D] dark:bg-[#1F2129] dark:text-[#C7C9D4]'
                    }`}
                  >
                    {status === 'all'
                      ? isFr
                        ? 'Tous'
                        : 'All'
                      : status === 'pending'
                      ? isFr
                        ? `En attente (${pendingTestimonials.length})`
                        : `Pending (${pendingTestimonials.length})`
                      : status === 'approved'
                      ? isFr
                        ? 'Approuvés'
                        : 'Approved'
                      : isFr
                      ? 'Rejetés'
                      : 'Rejected'}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setEditingTestimonial({
                      id: `test-${Date.now()}`,
                      name: '',
                      author: '',
                      role: '',
                      company: '',
                      content: '',
                      text: '',
                      status: 'approved',
                      createdAt: new Date().toISOString().split('T')[0],
                    });
                    setShowTestimonialForm(true);
                  }}
                  className="rounded-[8px] bg-[#4F66E8] px-3.5 py-1.5 text-[12px] font-semibold text-[#FCFCFA]"
                >
                  + {isFr ? 'Ajouter' : 'Add'}
                </button>
              </div>
            </div>

            {showTestimonialForm && editingTestimonial && (
              <div className="rounded-[14px] border border-[#4F66E8]/40 bg-[#F2F2EB] p-6 dark:bg-[#1F2129]">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-[12px] font-semibold">
                      {isFr ? 'Auteur *' : 'Author *'}
                    </label>
                    <input
                      type="text"
                      value={editingTestimonial.name}
                      onChange={(e) =>
                        setEditingTestimonial({
                          ...editingTestimonial,
                          name: e.target.value,
                          author: e.target.value,
                        })
                      }
                      className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[12px] font-semibold">
                      {isFr ? 'Rôle' : 'Role'}
                    </label>
                    <input
                      type="text"
                      value={editingTestimonial.role}
                      onChange={(e) =>
                        setEditingTestimonial({ ...editingTestimonial, role: e.target.value })
                      }
                      className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[12px] font-semibold">
                      {isFr ? 'Entreprise' : 'Company'}
                    </label>
                    <input
                      type="text"
                      value={editingTestimonial.company || ''}
                      onChange={(e) =>
                        setEditingTestimonial({ ...editingTestimonial, company: e.target.value })
                      }
                      className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="mb-1 block text-[12px] font-semibold">
                      {isFr ? 'Témoignage *' : 'Testimonial quote *'}
                    </label>
                    <textarea
                      rows={3}
                      value={editingTestimonial.content}
                      onChange={(e) =>
                        setEditingTestimonial({
                          ...editingTestimonial,
                          content: e.target.value,
                          text: e.target.value,
                        })
                      }
                      className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                    />
                  </div>
                </div>
                <div className="mt-4 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowTestimonialForm(false);
                      setEditingTestimonial(null);
                    }}
                    className="rounded-[8px] border border-[#D6D9D4] px-4 py-2 text-[12px] font-semibold dark:border-[#2A2F3D]"
                  >
                    {isFr ? 'Annuler' : 'Cancel'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!editingTestimonial.name.trim() || !editingTestimonial.content.trim())
                        return;
                      handleUpsertTestimonial(editingTestimonial);
                      setShowTestimonialForm(false);
                      setEditingTestimonial(null);
                      notify(isFr ? 'Témoignage enregistré.' : 'Testimonial saved.');
                    }}
                    className="rounded-[8px] bg-[#4F66E8] px-4 py-2 text-[12px] font-semibold text-[#FCFCFA]"
                  >
                    {isFr ? 'Enregistrer' : 'Save'}
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {testimonials
                .filter((t) => testimonialFilter === 'all' || t.status === testimonialFilter)
                .map((item) => (
                  <div
                    key={item.id}
                    className="rounded-[12px] border border-[#D6D9D4] bg-[#F2F2EB] p-5 dark:border-[#2A2F3D] dark:bg-[#1F2129]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-[15px] font-bold">{item.name || item.author}</span>
                        <span className="ml-2 text-[12px] text-[#616975] dark:text-[#C7C9D4]">
                          {item.role} {item.company ? `· ${item.company}` : ''}
                        </span>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase ${
                          item.status === 'approved'
                            ? 'bg-[#B2E0C7] text-[#171C24]'
                            : item.status === 'pending'
                            ? 'bg-amber-400/20 text-amber-600 dark:text-amber-300'
                            : 'bg-red-500/20 text-red-500'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[13px] italic text-[#171C24] dark:text-[#FCFCFA]">
                      “{item.content || item.text}”
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#D6D9D4] pt-3 text-[12px] dark:border-[#2A2F3D]">
                      {item.status !== 'approved' && (
                        <button
                          type="button"
                          onClick={() => {
                            handleUpdateTestimonialStatus(item.id, 'approved');
                            notify(isFr ? 'Témoignage approuvé et publié.' : 'Testimonial approved.');
                          }}
                          className="rounded-[6px] bg-[#B2E0C7] px-3 py-1 font-semibold text-[#171C24]"
                        >
                          {isFr ? 'Approuver' : 'Approve'}
                        </button>
                      )}
                      {item.status !== 'rejected' && (
                        <button
                          type="button"
                          onClick={() => {
                            handleUpdateTestimonialStatus(item.id, 'rejected');
                            notify(isFr ? 'Témoignage rejeté.' : 'Testimonial rejected.');
                          }}
                          className="rounded-[6px] border border-[#D6D9D4] px-3 py-1 font-semibold text-[#616975] dark:border-[#2A2F3D] dark:text-[#C7C9D4]"
                        >
                          {isFr ? 'Rejeter' : 'Reject'}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setEditingTestimonial(item);
                          setShowTestimonialForm(true);
                        }}
                        className="font-semibold text-[#4F66E8] hover:underline dark:text-[#B2E0C7]"
                      >
                        {isFr ? 'Modifier' : 'Edit'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          handleRemoveTestimonial(item.id);
                          notify(isFr ? 'Témoignage supprimé.' : 'Testimonial deleted.');
                        }}
                        className="font-semibold text-red-500 hover:underline"
                      >
                        {isFr ? 'Supprimer' : 'Delete'}
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* =========================================================
            TAB 7: SKILLS MANAGEMENT
           ========================================================= */}
        {activeTab === 'skills' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F66E8]">
                  {isFr ? 'STACK TECHNIQUE' : 'TECHNICAL STACK'}
                </div>
                <h1 className="mt-1 text-[26px] font-bold tracking-[-0.03em]">
                  {isFr ? 'Compétences par domaine' : 'Skills by category'}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const newCat: SkillCategoryItem = {
                      id: `cat-${Date.now()}`,
                      titleFr: 'Nouveau domaine',
                      titleEn: 'New Category',
                      descriptionFr: 'Description des compétences de ce domaine.',
                      descriptionEn: 'Description of skills in this category.',
                      tags: ['TypeScript', 'Solidity'],
                    };
                    setSkillsForm([...skillsForm, newCat]);
                  }}
                  className="rounded-[8px] border border-[#D6D9D4] bg-[#F2F2EB] px-4 py-2.5 text-[12px] font-semibold text-[#171C24] hover:border-[#4F66E8] dark:border-[#2A2F3D] dark:bg-[#1F2129] dark:text-[#FCFCFA]"
                >
                  {isFr ? '+ Ajouter un domaine' : '+ Add category'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    saveSkillCategories(skillsForm);
                    notify(
                      isFr
                        ? 'Compétences enregistrées avec succès.'
                        : 'Skills saved successfully.'
                    );
                  }}
                  className="rounded-[8px] bg-[#4F66E8] px-5 py-2.5 text-[12px] font-semibold text-[#FCFCFA] transition hover:brightness-110"
                >
                  {isFr ? 'Enregistrer les compétences' : 'Save skills'}
                </button>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {skillsForm.map((category, idx) => (
                <div
                  key={category.id}
                  className="flex flex-col justify-between space-y-4 rounded-[14px] border border-[#D6D9D4] bg-[#F2F2EB] p-5 dark:border-[#2A2F3D] dark:bg-[#1F2129]"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#4F66E8] dark:text-[#B2E0C7]">
                        0{idx + 1} / DOMAINE
                      </span>
                      {skillsForm.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const updated = skillsForm.filter((_, i) => i !== idx);
                            setSkillsForm(updated);
                          }}
                          className="text-[11px] font-semibold text-red-500 hover:underline"
                        >
                          {isFr ? 'Supprimer' : 'Delete'}
                        </button>
                      )}
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase text-[#4F66E8]">
                        {isFr ? 'Titre (FR)' : 'Title (FR)'}
                      </label>
                      <input
                        type="text"
                        value={category.titleFr}
                        onChange={(e) => {
                          const updated: SkillCategoryItem[] = skillsForm.map((c, i) =>
                            i === idx ? { ...c, titleFr: e.target.value } : c
                          );
                          setSkillsForm(updated);
                        }}
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3 py-2 text-[13px] font-bold dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase text-[#4F66E8]">
                        {isFr ? 'Titre (EN)' : 'Title (EN)'}
                      </label>
                      <input
                        type="text"
                        value={category.titleEn}
                        onChange={(e) => {
                          const updated: SkillCategoryItem[] = skillsForm.map((c, i) =>
                            i === idx ? { ...c, titleEn: e.target.value } : c
                          );
                          setSkillsForm(updated);
                        }}
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3 py-2 text-[13px] font-bold dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase text-[#616975]">
                        {isFr ? 'Description (FR)' : 'Description (FR)'}
                      </label>
                      <textarea
                        rows={2}
                        value={category.descriptionFr}
                        onChange={(e) => {
                          const updated: SkillCategoryItem[] = skillsForm.map((c, i) =>
                            i === idx ? { ...c, descriptionFr: e.target.value } : c
                          );
                          setSkillsForm(updated);
                        }}
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3 py-2 text-[12px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase text-[#616975]">
                        {isFr ? 'Description (EN)' : 'Description (EN)'}
                      </label>
                      <textarea
                        rows={2}
                        value={category.descriptionEn}
                        onChange={(e) => {
                          const updated: SkillCategoryItem[] = skillsForm.map((c, i) =>
                            i === idx ? { ...c, descriptionEn: e.target.value } : c
                          );
                          setSkillsForm(updated);
                        }}
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3 py-2 text-[12px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase text-[#616975]">
                        {isFr ? 'Compétences (séparées par des virgules)' : 'Skills (comma-separated)'}
                      </label>
                      <textarea
                        rows={4}
                        value={category.tags.join(', ')}
                        onChange={(e) => {
                          const updated: SkillCategoryItem[] = skillsForm.map((c, i) =>
                            i === idx
                              ? {
                                  ...c,
                                  tags: e.target.value
                                    .split(',')
                                    .map((s) => s.trim())
                                    .filter(Boolean),
                                }
                              : c
                          );
                          setSkillsForm(updated);
                        }}
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => {
                  saveSkillCategories(skillsForm);
                  notify(
                    isFr
                      ? 'Compétences enregistrées avec succès.'
                      : 'Skills saved successfully.'
                  );
                }}
                className="rounded-[8px] bg-[#171C24] px-6 py-2.5 text-[13px] font-semibold text-[#FCFCFA] transition hover:bg-[#4F66E8] dark:bg-[#B2E0C7] dark:text-[#171C24]"
              >
                {isFr ? 'Enregistrer les compétences' : 'Save skills'}
              </button>
            </div>
          </div>
        )}

        {/* =========================================================
            TAB 8: SERVICES & FAQ MANAGEMENT
           ========================================================= */}
        {activeTab === 'services' && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F66E8]">
                  {isFr ? 'OFFRE & QUESTIONS FRÉQUENTES' : 'OFFERING & FAQ'}
                </div>
                <h1 className="mt-1 text-[26px] font-bold tracking-[-0.03em]">
                  {isFr ? 'Services & FAQ' : 'Services & FAQ'}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const newService: ServiceItem = {
                      id: `srv-${Date.now()}`,
                      titleFr: 'Nouveau service',
                      titleEn: 'New Service',
                      descriptionFr: 'Description détaillée du service en français.',
                      descriptionEn: 'Detailed service description in English.',
                      tags: ['Web3', 'Full-Stack'],
                    };
                    setServicesForm([...servicesForm, newService]);
                  }}
                  className="rounded-[8px] border border-[#D6D9D4] bg-[#F2F2EB] px-4 py-2 text-[12px] font-semibold text-[#171C24] hover:border-[#4F66E8] dark:border-[#2A2F3D] dark:bg-[#1F2129] dark:text-[#FCFCFA]"
                >
                  {isFr ? '+ Ajouter un service' : '+ Add service'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    saveServices(servicesForm);
                    saveFaqs(faqsForm);
                    notify(
                      isFr
                        ? 'Services et FAQ enregistrés avec succès.'
                        : 'Services and FAQ saved successfully.'
                    );
                  }}
                  className="rounded-[8px] bg-[#4F66E8] px-5 py-2 text-[12px] font-semibold text-[#FCFCFA] transition hover:brightness-110"
                >
                  {isFr ? 'Tout enregistrer (Services & FAQ)' : 'Save all (Services & FAQ)'}
                </button>
              </div>
            </div>

            {/* Services Editor */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-[18px] font-bold">
                  {isFr ? `Services (${servicesForm.length})` : `Services (${servicesForm.length})`}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    saveServices(servicesForm);
                    notify(
                      isFr ? 'Services enregistrés avec succès.' : 'Services saved successfully.'
                    );
                  }}
                  className="rounded-[8px] bg-[#171C24] px-4 py-2 text-[12px] font-semibold text-[#FCFCFA] hover:bg-[#4F66E8] dark:bg-[#B2E0C7] dark:text-[#171C24]"
                >
                  {isFr ? 'Enregistrer les services' : 'Save services'}
                </button>
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                {servicesForm.map((service, idx) => (
                  <div
                    key={service.id}
                    className="space-y-3 rounded-[14px] border border-[#D6D9D4] bg-[#F2F2EB] p-5 dark:border-[#2A2F3D] dark:bg-[#1F2129]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F66E8]">
                        0{idx + 1} / SERVICE
                      </div>
                      {servicesForm.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            setServicesForm(servicesForm.filter((_, i) => i !== idx));
                          }}
                          className="text-[11px] font-semibold text-red-500 hover:underline"
                        >
                          {isFr ? 'Supprimer' : 'Delete'}
                        </button>
                      )}
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold">
                        {isFr ? 'Titre (FR)' : 'Title (FR)'}
                      </label>
                      <input
                        type="text"
                        value={service.titleFr}
                        onChange={(e) => {
                          const updated: ServiceItem[] = servicesForm.map((s, i) =>
                            i === idx ? { ...s, titleFr: e.target.value } : s
                          );
                          setServicesForm(updated);
                        }}
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3 py-2 text-[13px] font-bold dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold">
                        {isFr ? 'Titre (EN)' : 'Title (EN)'}
                      </label>
                      <input
                        type="text"
                        value={service.titleEn}
                        onChange={(e) => {
                          const updated: ServiceItem[] = servicesForm.map((s, i) =>
                            i === idx ? { ...s, titleEn: e.target.value } : s
                          );
                          setServicesForm(updated);
                        }}
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3 py-2 text-[13px] font-bold dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold">
                        {isFr ? 'Description (FR)' : 'Description (FR)'}
                      </label>
                      <textarea
                        rows={3}
                        value={service.descriptionFr}
                        onChange={(e) => {
                          const updated: ServiceItem[] = servicesForm.map((s, i) =>
                            i === idx ? { ...s, descriptionFr: e.target.value } : s
                          );
                          setServicesForm(updated);
                        }}
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3 py-2 text-[12px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold">
                        {isFr ? 'Description (EN)' : 'Description (EN)'}
                      </label>
                      <textarea
                        rows={3}
                        value={service.descriptionEn}
                        onChange={(e) => {
                          const updated: ServiceItem[] = servicesForm.map((s, i) =>
                            i === idx ? { ...s, descriptionEn: e.target.value } : s
                          );
                          setServicesForm(updated);
                        }}
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3 py-2 text-[12px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] font-semibold">
                        {isFr ? 'Tags (séparés par des virgules)' : 'Tags (comma-separated)'}
                      </label>
                      <input
                        type="text"
                        value={(service.tags || []).join(', ')}
                        onChange={(e) => {
                          const updated: ServiceItem[] = servicesForm.map((s, i) =>
                            i === idx
                              ? {
                                  ...s,
                                  tags: e.target.value
                                    .split(',')
                                    .map((t) => t.trim())
                                    .filter(Boolean),
                                }
                              : s
                          );
                          setServicesForm(updated);
                        }}
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3 py-2 text-[12px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Editor */}
            <div className="space-y-4 border-t border-[#D6D9D4] pt-6 dark:border-[#2A2F3D]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-[18px] font-bold">FAQ ({faqsForm.length})</h2>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const newFaq: FAQItem = {
                        id: `faq-${Date.now()}`,
                        questionFr: 'Nouvelle question fréquente ?',
                        questionEn: 'New frequently asked question?',
                        answerFr: 'Réponse détaillée en français.',
                        answerEn: 'Detailed answer in English.',
                      };
                      setFaqsForm([...faqsForm, newFaq]);
                    }}
                    className="rounded-[8px] border border-[#D6D9D4] bg-[#F2F2EB] px-4 py-2 text-[12px] font-semibold text-[#171C24] hover:border-[#4F66E8] dark:border-[#2A2F3D] dark:bg-[#1F2129] dark:text-[#FCFCFA]"
                  >
                    {isFr ? '+ Ajouter une question FAQ' : '+ Add FAQ item'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      saveFaqs(faqsForm);
                      notify(isFr ? 'FAQ enregistrée avec succès.' : 'FAQ saved successfully.');
                    }}
                    className="rounded-[8px] bg-[#171C24] px-4 py-2 text-[12px] font-semibold text-[#FCFCFA] hover:bg-[#4F66E8] dark:bg-[#B2E0C7] dark:text-[#171C24]"
                  >
                    {isFr ? 'Enregistrer la FAQ' : 'Save FAQ'}
                  </button>
                </div>
              </div>

              {faqsForm.map((faq, idx) => (
                <div
                  key={faq.id}
                  className="space-y-3 rounded-[12px] border border-[#D6D9D4] bg-[#F2F2EB] p-5 dark:border-[#2A2F3D] dark:bg-[#1F2129]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#4F66E8] dark:text-[#B2E0C7]">
                      FAQ #{idx + 1}
                    </span>
                    {faqsForm.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          setFaqsForm(faqsForm.filter((_, i) => i !== idx));
                        }}
                        className="text-[11px] font-semibold text-red-500 hover:underline"
                      >
                        {isFr ? 'Supprimer' : 'Delete'}
                      </button>
                    )}
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold">
                        Question (FR)
                      </label>
                      <input
                        type="text"
                        value={faq.questionFr}
                        onChange={(e) => {
                          const updated: FAQItem[] = faqsForm.map((f, i) =>
                            i === idx ? { ...f, questionFr: e.target.value } : f
                          );
                          setFaqsForm(updated);
                        }}
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3 py-2 text-[13px] font-semibold dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold">
                        Question (EN)
                      </label>
                      <input
                        type="text"
                        value={faq.questionEn}
                        onChange={(e) => {
                          const updated: FAQItem[] = faqsForm.map((f, i) =>
                            i === idx ? { ...f, questionEn: e.target.value } : f
                          );
                          setFaqsForm(updated);
                        }}
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3 py-2 text-[13px] font-semibold dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold">
                        {isFr ? 'Réponse (FR)' : 'Answer (FR)'}
                      </label>
                      <textarea
                        rows={2}
                        value={faq.answerFr}
                        onChange={(e) => {
                          const updated: FAQItem[] = faqsForm.map((f, i) =>
                            i === idx ? { ...f, answerFr: e.target.value } : f
                          );
                          setFaqsForm(updated);
                        }}
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold">
                        {isFr ? 'Réponse (EN)' : 'Answer (EN)'}
                      </label>
                      <textarea
                        rows={2}
                        value={faq.answerEn}
                        onChange={(e) => {
                          const updated: FAQItem[] = faqsForm.map((f, i) =>
                            i === idx ? { ...f, answerEn: e.target.value } : f
                          );
                          setFaqsForm(updated);
                        }}
                        className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3 py-2 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =========================================================
            TAB 9: SETTINGS — LOCATION & AVAILABILITY (Figma Frame #11:26)
           ========================================================= */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4F66E8]">
                {isFr ? 'CONFIGURATION GLOBALE' : 'GLOBAL CONFIGURATION'}
              </div>
              <h1 className="mt-1 text-[26px] font-bold tracking-[-0.03em]">
                {isFr
                  ? 'Paramètres : Hero, Localisation, Disponibilité & Contact'
                  : 'Settings: Hero, Location, Availability & Contact'}
              </h1>
            </div>

            <div className="rounded-[16px] border border-[#D6D9D4] bg-[#F2F2EB] p-6 dark:border-[#2A2F3D] dark:bg-[#1F2129]">
              <h2 className="text-[17px] font-bold">
                {isFr ? 'Textes du Hero, Localisation & Disponibilité' : 'Hero Texts, Location & Availability'}
              </h2>
              <p className="mt-1 text-[13px] text-[#616975] dark:text-[#C7C9D4]">
                {isFr
                  ? 'Ces informations sont affichées en temps réel dans le Hero et la section Contact du portfolio public.'
                  : 'These settings are displayed in real time in the public portfolio Hero and Contact sections.'}
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">
                    {isFr ? 'Badge d’expérience & rôle (FR)' : 'Role & Experience Badge (FR)'}
                  </label>
                  <input
                    type="text"
                    value={settingsForm.roleBadgeFr}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, roleBadgeFr: e.target.value })
                    }
                    className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">
                    {isFr ? 'Badge d’expérience & rôle (EN)' : 'Role & Experience Badge (EN)'}
                  </label>
                  <input
                    type="text"
                    value={settingsForm.roleBadgeEn}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, roleBadgeEn: e.target.value })
                    }
                    className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-semibold">
                    {isFr ? 'Sous-titre du Hero (FR)' : 'Hero Subtitle (FR)'}
                  </label>
                  <textarea
                    rows={2}
                    value={settingsForm.heroSubtitleFr}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, heroSubtitleFr: e.target.value })
                    }
                    className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">
                    {isFr ? 'Sous-titre du Hero (EN)' : 'Hero Subtitle (EN)'}
                  </label>
                  <textarea
                    rows={2}
                    value={settingsForm.heroSubtitleEn}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, heroSubtitleEn: e.target.value })
                    }
                    className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-semibold">
                    {isFr ? 'Localisation (FR)' : 'Location (FR)'}
                  </label>
                  <input
                    type="text"
                    value={settingsForm.locationFr}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, locationFr: e.target.value })
                    }
                    className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">
                    {isFr ? 'Localisation (EN)' : 'Location (EN)'}
                  </label>
                  <input
                    type="text"
                    value={settingsForm.locationEn}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, locationEn: e.target.value })
                    }
                    className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-semibold">
                    {isFr ? 'Texte de disponibilité (FR)' : 'Availability text (FR)'}
                  </label>
                  <input
                    type="text"
                    value={settingsForm.availabilityFr}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, availabilityFr: e.target.value })
                    }
                    className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">
                    {isFr ? 'Texte de disponibilité (EN)' : 'Availability text (EN)'}
                  </label>
                  <input
                    type="text"
                    value={settingsForm.availabilityEn}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, availabilityEn: e.target.value })
                    }
                    className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13px] font-semibold">
                    <input
                      type="checkbox"
                      checked={settingsForm.available}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, available: e.target.checked })
                      }
                      className="h-4 w-4 accent-[#4F66E8]"
                    />
                    <span>
                      {isFr
                        ? 'Statut actif (Voyant vert "Disponible" sur le portfolio)'
                        : 'Active status (Green "Available" indicator on portfolio)'}
                    </span>
                  </label>
                </div>
              </div>

              <h3 className="mt-7 border-t border-[#D6D9D4] pt-5 text-[15px] font-bold dark:border-[#2A2F3D]">
                {isFr ? 'Coordonnées & Réseaux' : 'Contact & Social Links'}
              </h3>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">Email</label>
                  <input
                    type="email"
                    value={settingsForm.email}
                    onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                    className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">WhatsApp</label>
                  <input
                    type="text"
                    value={settingsForm.whatsapp}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, whatsapp: e.target.value })
                    }
                    className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">GitHub URL</label>
                  <input
                    type="url"
                    value={settingsForm.github}
                    onChange={(e) => setSettingsForm({ ...settingsForm, github: e.target.value })}
                    className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">LinkedIn URL</label>
                  <input
                    type="url"
                    value={settingsForm.linkedin}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, linkedin: e.target.value })
                    }
                    className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    saveSettings(settingsForm);
                    notify(
                      isFr
                        ? 'Paramètres enregistrés avec succès.'
                        : 'Settings saved successfully.'
                    );
                  }}
                  className="rounded-[8px] bg-[#171C24] px-5 py-2.5 text-[13px] font-semibold text-[#FCFCFA] transition hover:bg-[#4F66E8] dark:bg-[#B2E0C7] dark:text-[#171C24]"
                >
                  {isFr ? 'Enregistrer les paramètres' : 'Save settings'}
                </button>
              </div>
            </div>

            {/* Admin Security & Credentials Management */}
            <div className="rounded-[16px] border border-[#D6D9D4] bg-[#F2F2EB] p-6 dark:border-[#2A2F3D] dark:bg-[#1F2129]">
              <h2 className="text-[17px] font-bold">
                {isFr
                  ? 'Sécurité & Identifiants de connexion Admin'
                  : 'Admin Login Security & Credentials'}
              </h2>
              <p className="mt-1 text-[13px] text-[#616975] dark:text-[#C7C9D4]">
                {isFr
                  ? 'Gérez vos adresses e-mail autorisées (Mikealladoum@gmail.com, damlegend48@gmail.com) et modifiez votre mot de passe administrateur à tout moment.'
                  : 'Manage your authorized login emails and update your administrator password anytime.'}
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-[12px] font-semibold">
                    {isFr
                      ? 'Adresses e-mail autorisées pour la connexion (séparées par des virgules)'
                      : 'Authorized Admin Emails (comma-separated)'}
                  </label>
                  <input
                    type="text"
                    value={adminAllowedEmails}
                    onChange={(e) => setAdminAllowedEmails(e.target.value)}
                    className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-semibold">
                    {isFr ? 'Nouveau mot de passe Admin *' : 'New Admin Password *'}
                  </label>
                  <input
                    type="password"
                    value={newAdminPassword}
                    onChange={(e) => setNewAdminPassword(e.target.value)}
                    placeholder="Minimum 6 caractères"
                    className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-semibold">
                    {isFr ? 'Confirmer le nouveau mot de passe *' : 'Confirm New Password *'}
                  </label>
                  <input
                    type="password"
                    value={confirmAdminPassword}
                    onChange={(e) => setConfirmAdminPassword(e.target.value)}
                    placeholder="Retapez le mot de passe"
                    className="w-full rounded-[8px] border border-[#D6D9D4] bg-[#FCFCFA] px-3.5 py-2.5 text-[13px] dark:border-[#2A2F3D] dark:bg-[#12141A]"
                  />
                </div>
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={async () => {
                    if (!newAdminPassword || newAdminPassword.trim().length < 6) {
                      notify(
                        isFr
                          ? 'Le mot de passe doit contenir au moins 6 caractères.'
                          : 'Password must be at least 6 characters.'
                      );
                      return;
                    }
                    if (newAdminPassword !== confirmAdminPassword) {
                      notify(
                        isFr
                          ? 'Les deux mots de passe ne correspondent pas.'
                          : 'Passwords do not match.'
                      );
                      return;
                    }
                    try {
                      const emails = adminAllowedEmails
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean);
                      const res = await fetch('/api/admin/auth', {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          newPassword: newAdminPassword.trim(),
                          emails,
                        }),
                      });
                      const data = await res.json();
                      if (res.ok && data.success) {
                        setNewAdminPassword('');
                        setConfirmAdminPassword('');
                        notify(
                          isFr
                            ? 'Mot de passe et e-mails Admin mis à jour avec succès !'
                            : 'Admin password and emails updated successfully!'
                        );
                      } else {
                        notify(data.error || 'Erreur lors de la mise à jour.');
                      }
                    } catch {
                      notify(
                        isFr
                          ? 'Erreur réseau lors de la mise à jour du mot de passe.'
                          : 'Network error while updating password.'
                      );
                    }
                  }}
                  className="rounded-[8px] bg-[#4F66E8] px-5 py-2.5 text-[13px] font-semibold text-[#FCFCFA] transition hover:brightness-110"
                >
                  {isFr
                    ? 'Mettre à jour le mot de passe Admin'
                    : 'Update Admin password'}
                </button>
              </div>
            </div>

            {/* Contact Messages Inbox */}
            <div className="rounded-[16px] border border-[#D6D9D4] bg-[#F2F2EB] p-6 dark:border-[#2A2F3D] dark:bg-[#1F2129]">
              <h2 className="text-[17px] font-bold">
                {isFr
                  ? `Messages reçus (${messages.length})`
                  : `Received messages (${messages.length})`}
              </h2>
              {messages.length === 0 ? (
                <p className="mt-2 text-[13px] text-[#616975] dark:text-[#C7C9D4]">
                  {isFr ? 'Aucun message reçu pour le moment.' : 'No messages received yet.'}
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className="rounded-[10px] border border-[#D6D9D4] bg-[#FCFCFA] p-4 dark:border-[#2A2F3D] dark:bg-[#12141A]"
                    >
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="font-bold">
                          {msg.name} ({msg.email})
                        </span>
                        <button
                          type="button"
                          onClick={() => deleteContactMessage(msg.id)}
                          className="text-red-500 hover:underline"
                        >
                          {isFr ? 'Supprimer' : 'Delete'}
                        </button>
                      </div>
                      <div className="mt-1 text-[13px] font-semibold text-[#4F66E8]">
                        {msg.subject}
                      </div>
                      <p className="mt-1 text-[13px] text-[#616975] dark:text-[#C7C9D4]">
                        {msg.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
