import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { ArrowUpRight, BadgeCheck, GitPullRequest, Heart, Link2 } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import authorData from "../../../data/author.json";
import { pageMeta } from "@/lib/site";

const title = "About";
const description =
  "Who maintains CyberSec Roadmap, why it exists, and how to get in touch.";

export const metadata: Metadata = {
  title,
  description,
  ...pageMeta("/about/", title, description),
};

/*
 * author.json ships with template values for some links. Rather than render a
 * dead link, anything still holding a placeholder is simply left out.
 */
const placeholderPattern = /your[-_](profile|handle|username)/i;

const isReal = (url?: string | null) =>
  Boolean(url && url.trim() && !placeholderPattern.test(url));

const socialLinks = [
  { label: "Instagram", handle: `@${authorData.instagramHandle}`, url: authorData.instagramUrl },
  {
    label: "LinkedIn",
    handle: authorData.linkedinUrl.replace(/^https?:\/\/(www\.)?linkedin\.com\//, "").replace(/\/$/, ""),
    url: authorData.linkedinUrl,
  },
  { label: "X", handle: "Profile", url: authorData.twitterUrl },
  { label: "GitHub", handle: "Repository", url: authorData.githubUrl },
].filter((link) => isReal(link.url));

const supportLinks = [
  { label: "Ko-fi", url: authorData.supportLinks?.kofi },
  { label: "Buy Me a Coffee", url: authorData.supportLinks?.buyMeACoffee },
  { label: "GitHub Sponsors", url: authorData.supportLinks?.githubSponsors },
].filter((link) => isReal(link.url));

// Checked at build time: the photo is used once it is added to /public, initials until then.
const hasPhoto =
  Boolean(authorData.photoUrl) &&
  existsSync(join(process.cwd(), "public", authorData.photoUrl.replace(/^\//, "")));

const initials = authorData.name
  .split(/\s+/)
  .map((part) => part[0])
  .join("")
  .slice(0, 2)
  .toUpperCase();

function CardHeading({ icon: Icon, children }: { icon: typeof Link2; children: string }) {
  return (
    <h2 className="flex items-center gap-2 eyebrow">
      <Icon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
      {children}
    </h2>
  );
}

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 glow-brand" />
        <Container className="relative">
          <div className="py-14 sm:py-16">
            <span className="chip"><span className="text-muted-foreground">About</span></span>
            <h1 className="mt-4 text-display-lg text-balance">
              Why this site{" "}
              <span className="text-gradient">exists.</span>
            </h1>
            <div className="surface-raised bevel mt-8 max-w-3xl p-6 sm:p-7">
              <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
                Cybersecurity has no shortage of learning material. What it lacks
                is order — a way to tell which resource comes first, which one is
                worth the evening, and which one quietly wants your card details on
                page three. This site is an attempt at that order, kept free.
              </p>
            </div>
          </div>
        </Container>
      </div>

      <Container>
        <div className="grid gap-6 py-14 lg:grid-cols-3">
          {/* Profile */}
          <section className="surface-raised bevel relative overflow-hidden p-6 sm:p-8 lg:col-span-2">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px"
              style={{
                background: "linear-gradient(90deg, transparent, hsl(var(--primary) / 0.7), transparent)",
              }}
            />
            <h2 className="eyebrow">Maintained by</h2>

            <div className="mt-5 flex items-center gap-5">
              {hasPhoto ? (
                // eslint-disable-next-line @next/next/no-img-element -- static export, images are unoptimised anyway
                <img
                  src={authorData.photoUrl}
                  alt={authorData.name}
                  width={80}
                  height={80}
                  className="h-20 w-20 shrink-0 rounded-full object-cover ring-2 ring-primary/50 ring-offset-2 ring-offset-surface-raised"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary-subtle font-mono text-xl font-semibold text-primary"
                >
                  {initials}
                </span>
              )}
              <div className="min-w-0">
                <p className="text-title">{authorData.name}</p>
                <p className="mt-1 text-muted-foreground">{authorData.title}</p>
              </div>
            </div>

            <p className="mt-6 text-pretty text-[15px] leading-relaxed text-muted-foreground">
              {authorData.extendedBio}
            </p>

            {authorData.credentials?.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Credentials">
                {authorData.credentials.map((credential) => (
                  <li
                    key={credential}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-muted-foreground"
                  >
                    <BadgeCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    {credential}
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Side cards */}
          <div className="flex flex-col gap-6">
            {socialLinks.length > 0 && (
              <section className="surface p-6">
                <CardHeading icon={Link2}>Elsewhere</CardHeading>
                <ul className="mt-4 divide-y divide-border overflow-hidden rounded-lg border border-border">
                  {socialLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-4 bg-surface-raised px-4 py-3 text-sm transition-colors duration-150 hover:bg-subtle"
                      >
                        <span className="min-w-0">
                          <span className="block font-medium text-foreground">{link.label}</span>
                          <span className="block truncate text-xs text-faint-foreground">
                            {link.handle}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-faint-foreground transition-colors duration-150 group-hover:text-primary"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="surface p-6">
              <CardHeading icon={GitPullRequest}>Contributing</CardHeading>
              <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
                Every resource listed here has to be free to access. If you know
                something that belongs on a path — or spot a link that has rotted —
                corrections are welcome.
              </p>
            </section>

            {supportLinks.length > 0 && (
              <section className="surface p-6">
                <CardHeading icon={Heart}>Support</CardHeading>
                <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
                  The site is free and stays free. If it saved you time, you can
                  put something toward the hosting and the hours of curation.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {supportLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center rounded-md border border-border-strong px-3 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-subtle"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </Container>
    </SiteShell>
  );
}
