import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_CONFIG, THEME_STORAGE_KEY } from "@/lib/constants";
import { Header } from "@/components/layout/Header/Header";
import { Footer } from "@/components/layout/Footer/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  keywords: [
    "Rubi Choudhary",
    "Frontend Developer",
    "React.js Developer",
    "Next.js Developer",
    "Frontend Engineer",
    "JavaScript Developer",
    "TypeScript Developer",
    "UI Engineer",
    "REST API Integration",
    "Responsive Web Development",
    "WordPress Developer",
    "Bengaluru",
  ],
  authors: [{ name: "Rubi Choudhary" }],
  openGraph: {
    type: "website",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    siteName: "Rubi Choudhary Portfolio",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('${THEME_STORAGE_KEY}');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = (stored === 'dark' || stored === 'light') ? stored : (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
