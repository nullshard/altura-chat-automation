import type { Metadata } from 'next';
import { Manrope, Space_Grotesk } from 'next/font/google';
import './globals.css';
import I18nProvider from './i18n-provider';
import { AuthProvider } from '@/contexts/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { QueryProvider } from '@/providers/query-provider';
import { AuthStoreProvider } from './context/AuthStore';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope', // This creates a CSS variable
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: 'Altura Chat Automations',
  description: 'Altura Chat Automations',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body className="font-manrope">
        <QueryProvider>
          <AuthProvider>
            <AuthStoreProvider>
              <ThemeProvider>
                <I18nProvider>{children}</I18nProvider>
              </ThemeProvider>
            </AuthStoreProvider>
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
