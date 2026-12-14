import { Inter, Fragment_Mono } from 'next/font/google';
import { ThemeProvider } from '../theme/ThemeContext';
import Layout from '../components/Layout';
import ErrorBoundary from '../components/ErrorBoundary';
import './globals.css';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import { GA_TRACKING_ID } from '../lib/analytics';
import { SITE_URL } from '../lib/siteUrl';

// Inter is the fallback face. The theme's font stack puts the system font
// first, so Apple devices render SF Pro and everything else renders Inter.
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

// Mono for code. Fragment Mono ships a single weight.
const fragmentMono = Fragment_Mono({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-mono',
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  // Deliberately NO `alternates.canonical` here. Next merges page metadata over
  // layout metadata, so a canonical set on the root layout silently propagates
  // to every page that does not override it — /blog, /projects and /social all
  // shipped declaring themselves duplicates of the homepage. Each route owns its
  // own canonical instead; the homepage sets its own in app/page.js.
  title: 'Michael Lynn — Engineer at SpaceXAI, Developer Advocate & Advisor',
  description: 'Engineer at SpaceXAI (x.ai). I build with AI and modern data platforms — talks, open-source projects, writing, and hands-on workshops from 15+ years in tech.',
  authors: [{ name: 'Michael Lynn' }],
  creator: 'Michael Lynn',
  publisher: 'Michael Lynn',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Michael Lynn',
    title: 'Michael Lynn — Engineer at SpaceXAI, Developer Advocate & Advisor',
    description: 'Writing, open-source projects, talks, and hands-on workshops about building useful AI systems.',
    // No `images` key: app/opengraph-image.js generates the card and Next wires
    // it into og:image and twitter:image for every page that doesn't set its own.
    // Listing images here would take precedence and suppress it — which is how
    // the site ended up pointing at /images/og-image.jpg, a file that never
    // existed, leaving every share with a blank preview.
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Michael Lynn — Engineer at SpaceXAI, Developer Advocate & Advisor',
    description: 'Writing, open-source projects, talks, and hands-on workshops about building useful AI systems.',
    creator: '@mlynn',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: the script below stamps data-theme and
    // color-scheme on <html> before React hydrates, which React otherwise
    // reports as extra server attributes on every page.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${fragmentMono.variable}`}
    >
      <head>
        {/*
          Resolve the theme before first paint. Without this the app rendered
          dark by default and corrected itself after hydration, so every
          light-mode visitor saw a dark flash on hard load.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t='dark';try{t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}var d=document.documentElement;d.dataset.theme=t;d.style.colorScheme=t;}catch(e){}window.__INITIAL_THEME__=t;})();`,
          }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/letter-m.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Michael Lynn — Writing"
          href="/feed.xml"
        />
        {/*
          Google Analytics, only when an ID is configured. Without the guard a
          build with no NEXT_PUBLIC_GA_ID requested gtag/js?id=undefined on every
          page: a wasted request, a console error, and a lower Best Practices
          score.
        */}
        {GA_TRACKING_ID && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
            />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
            >
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_TRACKING_ID}', {
                  page_path: window.location.pathname,
                  send_page_view: true,
                  page_title: document.title,
                  page_location: window.location.href,
                  page_referrer: document.referrer,
                  transport_type: 'beacon',
                  anonymize_ip: true,
                  cookie_flags: 'SameSite=None;Secure',
                  debug_mode: window.location.hostname === 'localhost',
                });
              `}
            </Script>
          </>
        )}
      </head>
      <body style={{ margin: 0, padding: 0 }}>
        <ErrorBoundary>
          <ThemeProvider>
            <Layout>{children}</Layout>
          </ThemeProvider>
        </ErrorBoundary>
        <Analytics />
      </body>
    </html>
  );
}
