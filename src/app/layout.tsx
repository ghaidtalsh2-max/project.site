import type { Metadata } from 'next';
import { Inter, Cairo, Outfit } from 'next/font/google';
import './globals.css';
import { I18nProvider } from '@/context/I18nContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { JourneyProvider } from '@/context/JourneyContext';
import { Header } from '@/components/navigation/Header';
import { Footer } from '@/components/navigation/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

export const viewport: import('next').Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'WASL (وَصْل) — AI-Guided Relocation & International Travel Companion',
  description:
    'Experience seamless international transition with WASL. AI-guided cultural orientation, situational language guidance, verified Google Places, and digital safety scam screening.',
  keywords: [
    'WASL',
    'relocation companion',
    'travel AI',
    'cultural etiquette',
    'study abroad Japan',
    'expat guide',
    'scam detector',
  ],
  authors: [{ name: 'WASL Team' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" className={`${inter.variable} ${cairo.variable} ${outfit.variable} dark`} suppressHydrationWarning>
      <body className="font-sans antialiased min-h-screen flex flex-col justify-between selection:bg-wasl-pink-500 selection:text-white">
        <I18nProvider>
          <ThemeProvider>
            <JourneyProvider>
              <Header />
              <main className="flex-1 w-full flex flex-col">{children}</main>
              <Footer />
            </JourneyProvider>
          </ThemeProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
