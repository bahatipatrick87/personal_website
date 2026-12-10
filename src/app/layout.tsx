import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SiteHeader } from "@/components/site-header";
import { AppProviders } from "@/components/app-providers";
import { getMetadataBase, getSiteUrl } from "@/lib/site";
import { SocialFooter } from "@/components/social-footer";
import { SOCIAL } from "@/lib/social";
import { PROFILE } from "@/lib/profile";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: "Patrick Bahati | Data Scientist, Machine Learning & AI",
    template: "%s | Patrick Bahati",
  },
  description:
    "Patrick Bahati is a Data Scientist in Messina, Italy, working in machine learning, deep learning, generative AI, big data and spiking neural networks.",
  applicationName: "Patrick Bahati",
  authors: [{ name: "Patrick Bahati", url: SOCIAL.linkedin }],
  creator: "Patrick Bahati",
  openGraph: {
    title: "Patrick Bahati | Data Scientist, Machine Learning & AI",
    description:
      "Data Scientist working in machine learning, deep learning, generative AI and big data.",
    type: "profile",
    locale: "en_US",
    siteName: "Patrick Bahati",
    images: [{ url: PROFILE.photo, width: 1024, height: 768, alt: "Patrick Bahati" }],
  },
  robots: {
    index: true,
    follow: true,
  },
  twitter: {
    card: "summary_large_image",
    title: "Patrick Bahati | Data Scientist, Machine Learning & AI",
    description:
      "Portfolio and academic profile of Patrick Bahati, Data Scientist.",
    images: [PROFILE.photo],
  },
};

export const viewport = {
  width: "device-width" as const,
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f8fc" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1120" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteUrl = getSiteUrl();
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Patrick Bahati",
    url: siteUrl,
    image: `${siteUrl}${PROFILE.photo}`,
    jobTitle: "Data Scientist",
    email: `mailto:${PROFILE.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Messina",
      addressCountry: "IT",
    },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Università degli Studi di Messina" },
      { "@type": "CollegeOrUniversity", name: "Nkumba University" },
    ],
    knowsAbout: [
      "Data Science",
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "Federated Learning",
      "Big Data",
      "Anomaly Detection",
      "Spiking Neural Networks",
    ],
    sameAs: [SOCIAL.linkedin, SOCIAL.github],
  };

  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${geistMono.variable} antialiased bg-[color:var(--bg-body)] text-[color:var(--text-main)]`}
      >
        <AppProviders>
          <div className="flex min-h-screen flex-col">
            <a href="#main-content" className="skip-link">
              Skip to main content
            </a>
            <SiteHeader />
            <main id="main-content" className="w-full flex-1" tabIndex={-1}>
              {children}
            </main>
            <footer className="border-t border-[color:var(--border-subtle)] bg-[color:var(--bg-surface-soft)]/95">
              <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-6 text-xs text-[color:var(--text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
                <p className="order-2 text-center sm:order-1 sm:text-left">
                  © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
                </p>
                <div className="order-1 flex justify-center sm:order-2 sm:justify-end">
                  <SocialFooter />
                </div>
              </div>
            </footer>
          </div>
        </AppProviders>
        <Analytics />
      </body>
    </html>
  );
}
