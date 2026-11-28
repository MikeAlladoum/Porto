import './globals.css';
import type { Metadata } from 'next';
import { PortfolioProvider } from '@/lib/portfolio-store';

export const metadata: Metadata = {
  title: 'Mike Alladoum — Software Engineer · Blockchain & Web3',
  description:
    'Portfolio de Mike Alladoum — Ingénieur logiciel, Blockchain & Web3. Smart contracts, applications web et expériences décentralisées.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="min-h-screen bg-editorial-bg text-editorial-ink dark:bg-editorial-dark dark:text-editorial-bg antialiased">
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}
