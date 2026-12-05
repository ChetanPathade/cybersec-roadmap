/**
 * Colour identity for each domain.
 *
 * Hue is assigned by family rather than by index, so related work reads as
 * related at a glance: offensive work runs warm, defensive work runs cool,
 * governance is amber, and engineering is violet-blue.
 *
 * Values are raw HSL triplets so they can be dropped into a CSS custom
 * property (--card-accent) and reused for borders, glows, tints and bars.
 */

export type DomainAccent = {
  /** HSL triplet, e.g. "243 75% 56%" */
  light: string;
  /** Slightly brighter for dark backgrounds. */
  dark: string;
};

const families = {
  offensive: { light: "349 72% 50%", dark: "351 85% 68%" },
  adversary: { light: "17 82% 48%", dark: "22 90% 64%" },
  defensive: { light: "190 88% 36%", dark: "188 88% 58%" },
  detection: { light: "215 85% 48%", dark: "213 92% 68%" },
  forensics: { light: "262 70% 54%", dark: "266 88% 72%" },
  governance: { light: "35 84% 40%", dark: "40 90% 60%" },
  engineering: { light: "243 72% 56%", dark: "243 90% 74%" },
  emerging: { light: "160 74% 32%", dark: "158 70% 55%" },
} satisfies Record<string, DomainAccent>;

const bySlug: Record<string, DomainAccent> = {
  "network-security": families.defensive,
  "penetration-testing": families.offensive,
  "web-application-security": families.offensive,
  "cloud-security": families.detection,
  soc: families.detection,
  "application-security": families.engineering,
  "digital-forensics": families.forensics,
  "incident-response": families.adversary,
  "malware-analysis": families.forensics,
  cryptography: families.engineering,
  grc: families.governance,
  iam: families.governance,
  "threat-intelligence": families.adversary,
  "reverse-engineering": families.forensics,
  "red-teaming": families.offensive,
  "blue-teaming": families.defensive,
  "purple-teaming": families.forensics,
  "iot-security": families.emerging,
  "mobile-security": families.emerging,
  devsecops: families.engineering,
  "ai-security": families.emerging,
};

const fallback = families.engineering;

export function domainAccent(slug: string): DomainAccent {
  return bySlug[slug] ?? fallback;
}

/**
 * Inline style carrying both theme values. Pair it with the `accent-scope`
 * class, which resolves `--card-accent` to the right one per theme; every
 * tinted border, glow, dot and bar inside then reads that single variable.
 */
export function accentStyle(slug: string): React.CSSProperties {
  const accent = domainAccent(slug);
  return {
    ["--accent-light" as string]: accent.light,
    ["--accent-dark" as string]: accent.dark,
  };
}
