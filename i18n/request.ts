const locales = ['en', 'fr'] as const;
const defaultLocale = 'fr';

export default async function requestConfig({ locale }: { locale?: string } = {}) {
  const loc = locale && locales.includes(locale as (typeof locales)[number]) ? locale : defaultLocale;

  try {
    const mod = await import(`../messages/${loc}.json`);
    const messages = mod?.default ?? mod;
    return { locale: loc, messages };
  } catch {
    return { locale: loc, messages: {} };
  }
}
