import type { Metadata } from 'next';
import { IBM_Plex_Mono, Inter, Space_Grotesk } from 'next/font/google';
import { siteConfig } from '@/data/site';
import { getSiteUrl } from '@/lib/site-url';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const display = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = getSiteUrl();
const title = 'Aditya Prasad — AI & ML Student | Digital Builder';
const description =
  'Portfolio of Aditya Prasad, a CSE (AI & ML) student at Government Engineering College, Khagaria, building web projects and visual stories. Open to internships and collaborations.';

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  keywords: [
    'Aditya Prasad',
    'CSE AI ML',
    'Government Engineering College Khagaria',
    'AI & Machine Learning',
    'Web Developer',
    'Portfolio',
  ],
  authors: [{ name: siteConfig.name }],
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    shortcut: ['/favicon.svg'],
  },
  openGraph: {
    title: 'Aditya Prasad — Digital Universe',
    description,
    type: 'website',
    url: '/',
    siteName: 'Aditya Prasad — Digital Universe',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aditya Prasad — Digital Universe',
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `(function(){try{var saved=window.localStorage.getItem('theme');var theme=saved==='light'||saved==='dark'?saved:(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=theme;}catch(e){document.documentElement.dataset.theme='dark';}})();`;

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.name,
  url: siteUrl.toString(),
  email: `mailto:${siteConfig.email}`,
  jobTitle: 'CSE (AI & ML) Student',
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: siteConfig.college,
  },
  sameAs: [
    siteConfig.socials.github,
    siteConfig.socials.linkedin,
    siteConfig.socials.instagram,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
