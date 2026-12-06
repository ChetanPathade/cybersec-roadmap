import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";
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
  metadataBase: new URL(SITE_URL),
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
    siteName: SITE_NAME,
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "CyberSec Roadmap — Free cybersecurity learning paths",
    description:
      `Structured learning paths across ${domainCount} cybersecurity domains. ${resourceCount} free resources, no paywalls.`,
    images: [OG_IMAGE.url],
  },
  robots: { index: true, follow: true },
};

// Dark-only site: tell the browser so form controls, scrollbars and the mobile address bar match.
export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#050a08",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Dark only: the theme is fixed, so no script or toggle is needed.
    <html lang="en" className={`dark ${sans.variable} ${mono.variable}`}>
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
