'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { usePortfolio } from '@/lib/portfolio-store';

export default function AdminLoginPage() {
  const router = useRouter();
  const { locale, setLocale } = usePortfolio();
  const isFr = locale === 'fr';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch('/api/admin/auth', { method: 'GET' });
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated) {
            localStorage.setItem(
              'adminSession',
              JSON.stringify({
                email: data.user?.email || 'admin@portfolio.dev',
                name: 'Mike Alladoum',
                loginTime: Date.now(),
                expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
              })
            );
            router.push('/admin/dashboard');
            return;
          }
        }
      } catch {
        // Fallback to localStorage check
      }

      localStorage.removeItem('adminSession');
    };

    checkSession();
  }, [router]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'login', email, password, remember }),
      });

      const data = await response.json();

      if (response.ok && (data.authenticated || data.success)) {
        const sessionObj = {
          email: data.user?.email || email.trim(),
          name: data.user?.name || 'Mike Alladoum',
          loginTime: Date.now(),
          expiresAt: Date.now() + (remember ? 7 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000),
        };
        localStorage.setItem('adminSession', JSON.stringify(sessionObj));
        if (remember) {
          localStorage.setItem('adminRemember', 'true');
        } else {
          localStorage.removeItem('adminRemember');
        }
        router.push('/admin/dashboard');
        return;
      }

      setError(
        data.error ||
          (isFr
            ? 'Identifiants invalides. Vérifiez votre adresse e-mail et votre mot de passe.'
            : 'Invalid credentials. Please check your email and password.')
      );
    } catch {
      setError(
        isFr
          ? 'Erreur de connexion au serveur d’authentification.'
          : 'Failed to connect to authentication server.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#12141A] px-4 py-12 text-[#FCFCFA]">
      {/* Top Bar */}
      <div className="mb-6 flex w-full max-w-[440px] items-center justify-between text-xs">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[#C7C9D4] transition hover:text-[#FCFCFA]"
        >
          <span>←</span>
          <span>{isFr ? 'Retour au portfolio' : 'Back to portfolio'}</span>
        </Link>

        <div className="inline-flex items-center rounded-[6px] border border-[#2A2F3D] bg-[#1F2129] p-0.5 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => setLocale('fr')}
            className={`rounded-[4px] px-2 py-0.5 transition ${
              isFr ? 'bg-[#FCFCFA] text-[#171C24]' : 'text-[#C7C9D4]'
            }`}
          >
            FR
          </button>
          <button
            type="button"
            onClick={() => setLocale('en')}
            className={`rounded-[4px] px-2 py-0.5 transition ${
              !isFr ? 'bg-[#FCFCFA] text-[#171C24]' : 'text-[#C7C9D4]'
            }`}
          >
            EN
          </button>
        </div>
      </div>

      {/* Figma Frame #3:162 Login Card */}
      <div className="w-full max-w-[440px] rounded-[16px] border border-[#D6D9D4]/25 bg-[#1F2129] p-8 shadow-2xl sm:p-10">
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B2E0C7]">
          MA. / STUDIO
        </div>

        <h1 className="mt-4 text-[28px] font-bold leading-[1.2] tracking-[-0.03em] text-[#FCFCFA]">
          {isFr ? 'Espace administrateur' : 'Administrator space'}
        </h1>

        <p className="mt-2 text-[14px] leading-[1.5] text-[#C7C9D4]">
          {isFr
            ? 'Connectez-vous pour gérer le portfolio.'
            : 'Sign in to manage the portfolio.'}
        </p>

        <form autoComplete="off" onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-[12px] font-semibold text-[#C7C9D4]"
            >
              {isFr ? 'Adresse e-mail' : 'Email address'}
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="off"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder=""
              className="w-full rounded-[8px] border border-[#D6D9D4]/30 bg-[#12141A] px-3.5 py-3 text-[13px] text-[#FCFCFA] outline-none transition focus:border-[#B2E0C7]"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-[12px] font-semibold text-[#C7C9D4]"
            >
              {isFr ? 'Mot de passe' : 'Password'}
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder=""
              className="w-full rounded-[8px] border border-[#D6D9D4]/30 bg-[#12141A] px-3.5 py-3 text-[13px] text-[#FCFCFA] outline-none transition focus:border-[#B2E0C7]"
            />
          </div>

          <div className="flex items-center justify-between pt-1 text-[12px] text-[#C7C9D4]">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={remember}
                onChange={() => setRemember(!remember)}
                className="h-3.5 w-3.5 rounded border-[#D6D9D4]/30 bg-[#12141A] accent-[#B2E0C7]"
              />
              <span>{isFr ? 'Rester connecté (7j)' : 'Keep me signed in (7d)'}</span>
            </label>
          </div>

          {error && (
            <div className="rounded-[8px] border border-red-400/40 bg-red-500/10 px-3.5 py-2.5 text-[12px] text-red-200">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex w-full items-center justify-center rounded-[8px] bg-[#B2E0C7] px-5 py-3.5 text-[13px] font-semibold text-[#171C24] transition hover:brightness-95 disabled:opacity-60"
          >
            {loading
              ? isFr
                ? 'Connexion en cours...'
                : 'Signing in...'
              : isFr
              ? 'Se connecter →'
              : 'Sign in →'}
          </button>
        </form>

        <div className="mt-6 border-t border-[#2A2F3D] pt-4 text-center text-[12px] text-[#C7C9D4]">
          {isFr
            ? 'Accès réservé · Inscription désactivée'
            : 'Restricted access · Public registration disabled'}
        </div>
      </div>
    </main>
  );
}
