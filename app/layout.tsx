import type { Metadata } from 'next';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';

export const metadata: Metadata = {
  metadataBase: new URL('https://qaimkhan.dev'),
  title: 'Qaim Khan | Senior Full Stack Developer & UI Architect',
  description: 'Luxury developer portfolio for Qaim Khan - Senior Full Stack Engineer specializing in Next.js, React, TypeScript, Node.js, and cinematic UI design.',
  keywords: [
    'Qaim Khan',
    'Full Stack Developer',
    'Next.js Developer',
    'React Engineer',
    'TypeScript Developer',
    'Portfolio',
    'UI Architect',
    'Luxury Web Design'
  ],
  authors: [{ name: 'Qaim Khan' }],
  openGraph: {
    title: 'Qaim Khan | Senior Full Stack Developer',
    description: 'Explore the portfolio of Qaim Khan - Full Stack Web Developer & UI Architect.',
    url: 'https://qaimkhan.dev',
    siteName: 'Qaim Khan Portfolio',
    images: [
      {
        url: '/qaim_khan_avatar.jpg',
        width: 800,
        height: 800,
        alt: 'Qaim Khan'
      }
    ],
    locale: 'en_US',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#050505] text-[#f5f5f5] antialiased selection:bg-gold/30 selection:text-white" suppressHydrationWarning>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
