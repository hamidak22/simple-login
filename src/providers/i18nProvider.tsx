'use client';

import { NextIntlClientProvider } from 'next-intl';
import { useEffect, useState } from 'react';

export default function I18nProvider({
  children,
  locale = 'en',
}: {
  children: React.ReactNode;
  locale: string;
}) {
  const [messages, setMessages] = useState(null);

  useEffect(() => {
    import(`../i18n/messages/${locale}.json`)
      .then((mod) => setMessages(mod.default))
      .catch((error) => console.error('Failed to load messages:', error));
  }, [locale]);

  if (!messages) return null;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}
