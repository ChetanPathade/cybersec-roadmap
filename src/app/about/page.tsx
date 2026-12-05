import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import authorData from "../../../data/author.json";

export const metadata: Metadata = {
  title: "About",
  description:
    "Who maintains CyberSec Roadmap, why it exists, and how to get in touch.",
};

/*
 * author.json ships with template values for some links. Rather than render a
 * dead link, anything still holding a placeholder is simply left out.
 */
const placeholderPattern = /your[-_](profile|handle|username)/i;

const isReal = (url?: string | null) =>
  Boolean(url && url.trim() && !placeholderPattern.test(url));

const socialLinks = [
  { label: "Instagram", url: authorData.instagramUrl },
  { label: "LinkedIn", url: authorData.linkedinUrl },
  { label: "X", url: authorData.twitterUrl },
  { label: "GitHub", url: authorData.githubUrl },
].filter((link) => isReal(link.url));

const supportLinks = [
  { label: "Ko-fi", url: authorData.supportLinks?.kofi },
  { label: "Buy Me a Coffee", url: authorData.supportLinks?.buyMeACoffee },
  { label: "GitHub Sponsors", url: authorData.supportLinks?.githubSponsors },
].filter((link) => isReal(link.url));

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 glow-brand" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid" />
        <Container width="text" className="relative">
          <div className="py-16 sm:py-20">
            <span className="chip"><span className="text-muted-foreground">About</span></span>
            <h1 className="mt-4 text-display-lg text-balance">
              Why this site{" "}
              <span className="text-gradient">exists.</span>
            </h1>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
              Cybersecurity has no shortage of learning material. What it lacks
              is order — a way to tell which resource comes first, which one is
              worth the evening, and which one quietly wants your card details on
              page three. This site is an attempt at that order, kept free.
            </p>
          </div>
        </Container>
      </div>

      <Container width="text">
        <div className="py-16">
          <section>
            <h2 className="eyebrow">Maintained by</h2>
            <p className="mt-4 text-title">{authorData.name}</p>
            <p className="mt-2 text-muted-foreground">{authorData.title}</p>

            <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-muted-foreground">
              <p className="text-pretty">{authorData.extendedBio}</p>
            </div>

            {authorData.credentials?.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-2">
                {authorData.credentials.map((credential) => (
                  <li
                    key={credential}
                    className="rounded-md border border-border px-3 py-1.5 text-sm text-muted-foreground"
                  >
                    {credential}
                  </li>
                ))}
              </ul>
            )}
          </section>

          {socialLinks.length > 0 && (
            <section className="mt-16 border-t border-border pt-10">
              <h2 className="eyebrow">Elsewhere</h2>
              <ul className="mt-5 divide-y divide-border overflow-hidden rounded-lg border border-border">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 px-5 py-4 text-[15px] transition-colors duration-150 hover:bg-subtle/60"
                    >
                      <span className="font-medium text-foreground">
                        {link.label}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-faint-foreground transition-colors duration-150 group-hover:text-foreground"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {supportLinks.length > 0 && (
            <section className="mt-16 border-t border-border pt-10">
              <h2 className="eyebrow">Support</h2>
              <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-muted-foreground">
                The site is free and stays free. If it saved you time, you can
                put something toward the hosting and the hours of curation.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {supportLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center rounded-md border border-border-strong px-4 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-subtle"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </section>
          )}

          <section className="mt-16 border-t border-border pt-10">
            <h2 className="eyebrow">Contributing</h2>
            <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-muted-foreground">
              Every resource listed here has to be free to access. If you know
              something that belongs on a path — or spot a link that has rotted —
              corrections are welcome.
            </p>
          </section>
        </div>
      </Container>
    </SiteShell>
  );
}
