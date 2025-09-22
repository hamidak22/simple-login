'use client';
import './globals.css';
import { ReactQueryProvider } from '@/providers/react-query';
import I18nProvider from '@/providers/i18nProvider';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="rtl">
      <body>
        <I18nProvider locale="en">
          <ReactQueryProvider>{children}</ReactQueryProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
