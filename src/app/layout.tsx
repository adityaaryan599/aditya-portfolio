import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aditya Prasad — AI & ML Student | Digital Builder',
  description: 'Portfolio of Aditya Prasad, a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning.',
  keywords: ['Aditya Prasad', 'CSE AI ML', 'Government Engineering College Khagaria', 'AI & Machine Learning', 'Web Developer'],
  openGraph: {
    title: 'Aditya Prasad — Digital Universe',
    description: 'Building ideas into digital experiences.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
