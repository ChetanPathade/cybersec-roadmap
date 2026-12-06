/**
 * The public address of the site. Change it here when moving to a custom domain:
 * canonical URLs, social previews, the sitemap and robots.txt all read from this.
 */
export const SITE_URL = "https://cybersec-roadmap-1sx.pages.dev";

export const SITE_NAME = "CyberSec Roadmap";

/** Social preview card (1200×630), served from /public. */
export const OG_IMAGE = {
  url: "/images/og/og.png",
  width: 1200,
  height: 630,
  alt: "CyberSec Roadmap: free, structured learning paths across every cybersecurity domain.",
};

/**
 * Per-page canonical URL and social preview. Next.js replaces (rather than merges) a
 * parent's openGraph/twitter objects, so every page sets the full set through this helper.
 */
export function pageMeta(path: string, title: string, description: string) {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} · ${SITE_NAME}`;
  return {
    alternates: { canonical: path },
    openGraph: {
      type: "website" as const,
      siteName: SITE_NAME,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
