import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/providers/theme-provider';
import { NavBar } from '@/components/NavBar';
import { Footer } from '@/components/Footer';
import { profile } from '@/data/profile';

export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title: {
    default: `${profile.name} – ${profile.title}`,
    template: `%s – ${profile.name}`,
  },
  description: profile.headline,
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    title: `${profile.name} – ${profile.title}`,
    description: profile.headline,
    url: 'https://example.com',
    siteName: profile.name,
    images: [{ url: '/og.png', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} – ${profile.title}`,
    description: profile.headline,
    images: ['/og.png'],
  },
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
};

const fontSans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const fontHeading = Space_Grotesk({ subsets: ['latin'], variable: '--font-heading', display: 'swap' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${fontSans.variable} ${fontHeading.variable} font-sans antialiased`}>
        <ThemeProvider>
          <NavBar />
          <main id="content" role="main" className="min-h-[70vh]">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}


