import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import WhatsAppChatBot from '@/components/WhatsAppChatBot';
import SmoothScroll from '@/components/SmoothScroll';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const fraunces = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});


export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF8F5' },
    { media: '(prefers-color-scheme: dark)', color: '#14130F' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://praveenkumarselvan.vercel.app'),
  title: {
    default: 'Front-End Developer in Bangalore & Dharmapuri | Praveen Kumar Selvan',
    template: '%s | Praveen Kumar Selvan',
  },
  
  
  description:
    "Explore Praveen Kumar Selvan's portfolio. Front-End Developer with 4+ years of experience in React.js, Next.js, TypeScript, and modern web application development. View projects, technical skills and professional experience.",
  keywords: [
    'Praveen Kumar Selvan',
    'Praveen Kumar Selvan Developer',
    'Front-End Developer in Dharmapuri',
    'Web Developer in Marandahalli',
    'Front-End Developer in Bangalore',
    'React Developer in Tamil Nadu',
    'Next.js Developer in Bangalore',
    'Front-End Developer',
    'Web Developer Dharmapuri',
    'Web Developer Marandahalli',
    'React Developer Bangalore',
    'Next.js Developer Tamil Nadu',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Praveen Kumar Selvan | Front-End Developer',
    description:
      'Front-End Developer specialising in React.js, Next.js, and TypeScript. Explore projects and professional experience.',
    url: '/',
    siteName: 'Praveen Kumar Selvan',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://praveenkumarselvan.vercel.app/images/praveen-hero.jpg?v=3',
        width: 736,
        height: 412,
        alt: 'Praveen Kumar Selvan — Front-End Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Praveen Kumar Selvan | Front-End Developer in Bangalore, Dharmapuri & Tamil Nadu',
    description:
      'Front-End Developer specialising in React.js, Next.js, TypeScript and modern web application development in Bangalore and Dharmapuri, Tamil Nadu.',
    images: [
      {
        url: 'https://praveenkumarselvan.vercel.app/images/praveen-hero.jpg?v=3',
        width: 736,
        height: 412,
        alt: 'Praveen Kumar Selvan — Front-End Developer',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Praveen Kumar Selvan',
  url: 'https://praveenkumarselvan.vercel.app/',
  image: 'https://praveenkumarselvan.vercel.app/images/praveen-hero.jpg?v=2',
  jobTitle: 'Front-End Developer',
  worksFor: {
    '@type': 'Organization',
    name: 'Nextbrain Technologies Pvt Ltd',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'City', name: 'Bengaluru' },
    { '@type': 'City', name: 'Dharmapuri' },
    { '@type': 'Place', name: 'Marandahalli' },
    { '@type': 'State', name: 'Tamil Nadu' },
  ],
  knowsAbout: [
    'Full Stack Development',
    'React.js',
    'Next.js',
    'Node.js',
    'TypeScript',
    'JavaScript',
    'Strapi',
    'REST APIs',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased selection:bg-verm selection:text-paper">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-verm focus:text-white focus:rounded-full focus:shadow-lg focus:outline-none mono text-xs uppercase"
        >
          Skip to content ➔
        </a>
        <SmoothScroll />
        {children}
        <WhatsAppChatBot />
      </body>
    </html>
  );
}

