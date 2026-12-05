import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import resourcesData from "../../data/resources.json";
import subdomainsData from "../../data/subdomains.json";

// Counts come from the data so the description never drifts from what the site actually lists.
const domainCount = subdomainsData.length;
const resourceCount = resourcesData.length;

const sans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});

const mono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CyberSec Roadmap — Free cybersecurity learning paths",
    template: "%s · CyberSec Roadmap",
  },
  description:
    `Structured learning paths across ${domainCount} cybersecurity domains, from beginner to advanced. ${resourceCount} free resources, certification comparisons, labs, and career guidance. No paywalls.`,
  keywords: [
    "cybersecurity",
    "learning roadmap",
    "free resources",
    "certifications",
    "penetration testing",
    "SOC",
    "cloud security",
    "network security",
  ],
  authors: [{ name: "Chetan Pathade" }],
  openGraph: {
    type: "website",
    title: "CyberSec Roadmap — Free cybersecurity learning paths",
    description:
      `Structured learning paths across ${domainCount} cybersecurity domains. ${resourceCount} free resources, certification comparisons, labs, and career guidance.`,
    siteName: "CyberSec Roadmap",
  },
  twitter: {
    card: "summary_large_image",
    title: "CyberSec Roadmap — Free cybersecurity learning paths",
    description:
      `Structured learning paths across ${domainCount} cybersecurity domains. ${resourceCount} free resources, no paywalls.`,
  },
  robots: { index: true, follow: true },
};

/*
 * Runs before first paint so the stored or system theme is applied without a flash.
 * Mirrors the read in useDarkMode — keep the storage key in sync with that hook.
 */
const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('csr_prefs_theme');
    var theme = stored ? JSON.parse(stored) : null;
    if (theme !== 'light' && theme !== 'dark') {
      theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.classList.toggle('dark', theme === 'dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
