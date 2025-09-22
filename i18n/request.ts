import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ locale }) => {
  const safeLocale = locale ?? 'en';
  try {
    const messages = (await import(`../i18n/${safeLocale}.json`)).default;
    return {
      locale: safeLocale,
      messages,
    };
  } catch (error) {
    return {
      locale: safeLocale,
      messages: { welcome: 'Welcome (error fallback)', greeting: 'Hello, {name}!' },
    };
  }
});