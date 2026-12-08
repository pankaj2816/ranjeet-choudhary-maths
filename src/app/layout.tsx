import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AnnouncementBanner from "@/components/layout/AnnouncementBanner";
import { ToastProvider } from "@/context/ToastContext";
import { LanguageProvider } from "@/context/LanguageContext";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL, pageUrl, personJsonLd } from "@/lib/seo";

const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-deva",
  display: "swap",
});

const isPages = process.env.GITHUB_ACTIONS === 'true';

export const metadata: Metadata = {
  referrer: 'strict-origin-when-cross-origin',
  metadataBase: new URL(isPages ? 'https://pankaj2816.github.io' : 'http://localhost:3000'),
  title: "Ranjeet Choudhary Sir | Maths Teacher, Class 9–12 | Alwar & Deeg",
  description: "Ranjeet Choudhary Sir (M.Sc. Maths, B.Ed.) teaches Class 9–12 Maths in Alwar and Deeg, Rajasthan. Free notes, formula sheets, papers and solutions.",
  applicationName: SITE_NAME,
  category: 'education',
  keywords: [
    "Ranjeet Choudhary Sir",
    "Ranjeet Sir Maths",
    "Maths teacher Alwar",
    "Maths teacher Deeg",
    "Maths teacher Laxmangarh",
    "Maths teacher Nagar Deeg",
    "Maths tuition Alwar",
    "Class 9 Maths notes",
    "Class 10 Maths notes",
    "Class 11 Maths notes",
    "Class 12 Maths notes",
    "CBSE Maths",
    "RBSE Maths",
    "NCERT Maths solutions",
    "Maths question papers",
    "JEE Main Maths",
    "गणित शिक्षक अलवर",
    "रणजीत चौधरी सर"
  ],
  authors: [{ name: "Ranjeet Choudhary Sir", url: pageUrl('/about') }],
  creator: "Ranjeet Choudhary Sir",
  publisher: "Ranjeet Choudhary Sir",
  alternates: { canonical: pageUrl('') },
  openGraph: {
    title: "Ranjeet Choudhary Sir | Mathematics Teacher, Class 9–12",
    description: "Learn Maths with Ranjeet Choudhary Sir: 8+ years teaching Class 9, 10, 11 and 12 in Alwar and Deeg. Free notes, question papers and worked solutions.",
    url: pageUrl(''),
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME
  },
  twitter: {
    card: 'summary_large_image',
    title: "Ranjeet Choudhary Sir | Mathematics Teacher, Class 9–12",
    description: "Free Maths notes, question papers and worked solutions for Class 9, 10, 11 and 12."
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 }
  },
  formatDetection: { telephone: false, email: false, address: false }
};

export const viewport: Viewport = {
  themeColor: '#0f766e',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${body.variable} ${devanagari.variable} font-sans`}>
      <body className="min-h-screen flex flex-col bg-paper text-ink">
        <JsonLd
          data={[
            {
              '@type': 'WebSite',
              '@id': `${SITE_URL}/#website`,
              name: SITE_NAME,
              alternateName: ['Ranjeet Choudhary Sir', 'Ranjeet Sir Maths'],
              url: pageUrl(''),
              inLanguage: ['en-IN', 'hi-IN'],
              publisher: { '@id': `${SITE_URL}/#ranjeet-choudhary` },
              potentialAction: {
                '@type': 'SearchAction',
                target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/search/?q={search_term_string}` },
                'query-input': 'required name=search_term_string',
              },
            },
            personJsonLd(),
          ]}
        />
        <LanguageProvider>
          <ToastProvider>
            <AnnouncementBanner />
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </ToastProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
