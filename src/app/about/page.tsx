import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, ChevronDown, GitPullRequest, Heart, Link2 } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import authorData from "../../../data/author.json";
import subdomains from "../../../data/subdomains.json";
import resources from "../../../data/resources.json";
import tools from "../../../data/tools.json";
import cheatsheets from "../../../data/cheatsheets.json";
import interviewRoles from "../../../data/interview.json";
import { pageMeta } from "@/lib/site";

const title = "About";
const description =
  "Who maintains CyberSec Roadmap, how resources are chosen and checked, and how to contribute.";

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

const repoUrl = authorData.githubUrl.replace(/\/$/, "");
const contributeActions = [
  { label: "Suggest a resource", href: `${repoUrl}/issues/new?template=1-suggest-resource.yml` },
  { label: "Report a broken link", href: `${repoUrl}/issues/new?template=2-broken-link.yml` },
  { label: "Report incorrect info", href: `${repoUrl}/issues/new?template=3-correction.yml` },
];

const stats = [
  { value: subdomains.length, label: "Domains" },
  { value: resources.length, label: "Free resources" },
  { value: tools.length, label: "Tools" },
  { value: cheatsheets.length, label: "Cheat sheets" },
  { value: interviewRoles.length, label: "Interview roles" },
];

// "Last updated" is the newest date anywhere in the data, so it moves only when content does.
const lastUpdated = [
  ...resources.flatMap((r) => [r.dateAdded, r.lastVerified ?? ""]),
  ...cheatsheets.map((c) => c.lastChecked),
]
  .filter(Boolean)
  .sort()
  .at(-1)!;
const lastUpdatedLabel = new Date(`${lastUpdated}T00:00:00Z`).toLocaleDateString("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const trackName = new Map(subdomains.map((d) => [d.slug, d.name]));
const recentlyAdded = [...resources]
  .sort((a, b) => b.dateAdded.localeCompare(a.dateAdded) || b.id.localeCompare(a.id))
  .slice(0, 5);

const criteria = [
  {
    title: "Free to use",
    body: "Everything listed can be used without paying. A free tier or a free audit track counts; a trial that ends in a paywall does not.",
  },
  {
    title: "Legal and authorised",
    body: "Offensive material is limited to labs, CTFs and systems you own or are authorised to test. No malware downloads, no evasion kits.",
  },
  {
    title: "Graded by level",
    body: "Each resource is placed at beginner, intermediate or advanced, and every track has at least three at each level, with a short Start-here path.",
  },
  {
    title: "Checked, with dates",
    body: "An automated link check runs every Monday. Each resource shows when it was last verified, and dead or paywalled links are fixed or removed.",
  },
  {
    title: "Current syntax",
    body: "Cheat sheets are checked against the tools' official documentation and say which versions they were checked against.",
  },
  {
    title: "Sourced corrections",
    body: "Facts such as salaries, versions and lab details link to their source, and corrections from readers need one too.",
  },
];

const principles = [
  { title: "No ads, no tracking", body: "No analytics, cookies or third-party scripts. Nothing is loaded from other domains." },
  { title: "No sign-up", body: "Your progress is saved in your own browser and never sent anywhere." },
  { title: "Open source", body: "All content and code are public under the MIT licence, and changes are reviewed in the open." },
  {
    title: "Built like a security project",
    body: "Hash-based Content Security Policy, pinned CI actions, secret scanning and dependency audits on every change.",
  },
];

const faqs = [
  {
    q: "Is it really free?",
    a: "Yes. The site has no paid tier, and every listed resource is free to use. Some certifications on the Certifications page cost money; their prices are shown so you can plan.",
  },
  {
    q: "Where is my progress stored?",
    a: "Only in your browser's local storage. Clearing your browser data resets it, and it does not sync between devices.",
  },
  {
    q: "Where should I start?",
    a: "Take the two-minute quiz to find a domain that fits you, then follow that track's Start-here path at your level.",
  },
  {
    q: "Can I use this for a class, team or study group?",
    a: "Yes. Link to it freely. The content is MIT-licensed, so you can also adapt it, as long as you keep the licence notice.",
  },
  {
    q: "How do I suggest a resource or report a problem?",
    a: "Use the forms below or the flag icon on any resource. You need a free GitHub account. Security issues, such as a listed link that now serves malware, should be reported privately.",
  },
];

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

            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dd className="tabular text-2xl font-semibold tracking-tight">{stat.value}</dd>
                  <dt className="mt-0.5 text-xs uppercase tracking-[0.13em] text-faint-foreground">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm text-faint-foreground">
              Last updated <time dateTime={lastUpdated}>{lastUpdatedLabel}</time>
            </p>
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
            {authorData.disclaimer && (
              <p className="mt-4 text-pretty text-xs leading-relaxed text-faint-foreground">
                {authorData.disclaimer}
              </p>
            )}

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
                Know something that belongs on a path, or spotted a link that has rotted?
                Each form takes about a minute.
              </p>
              <ul className="mt-4 divide-y divide-border overflow-hidden rounded-lg border border-border">
                {contributeActions.map((action) => (
                  <li key={action.label}>
                    <a
                      href={action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 bg-surface-raised px-4 py-3 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-subtle"
                    >
                      {action.label}
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-faint-foreground transition-colors duration-150 group-hover:text-primary"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={`${repoUrl}/blob/main/CONTRIBUTING.md`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-xs text-muted-foreground hover:text-foreground"
              >
                Prefer a pull request? Read the contributing guide →
              </a>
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

        <section className="border-t border-border py-14">
          <h2 className="text-title">How resources are chosen</h2>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted-foreground">
            The same rules apply to every link on the site, whoever suggests it.
          </p>
          <ol className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {criteria.map((item, index) => (
              <li key={item.title} className="bg-background p-6">
                <span className="tabular text-sm font-medium text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-[15px] font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-t border-border py-14">
          <h2 className="text-title">Principles</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {principles.map((item) => (
              <div key={item.title} className="surface p-6">
                <h3 className="flex items-center gap-2 text-[15px] font-semibold tracking-tight">
                  <BadgeCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                  {item.title}
                </h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Found a security problem, such as a listed link that now serves malware?{" "}
            <a
              href={`${repoUrl}/security/advisories/new`}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-foreground"
            >
              Report it privately
            </a>
            .
          </p>
        </section>

        <section className="border-t border-border py-14">
          <h2 className="text-title">Recently added</h2>
          <ul className="mt-6 divide-y divide-border overflow-hidden rounded-lg border border-border">
            {recentlyAdded.map((resource) => (
              <li key={resource.id} className="flex flex-col gap-1 bg-surface px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 text-sm font-medium text-foreground hover:text-primary"
                >
                  {resource.title}
                </a>
                <Link
                  href={`/domains/${resource.subDomain}/`}
                  className="shrink-0 text-xs text-muted-foreground hover:text-foreground"
                >
                  {trackName.get(resource.subDomain)} · {resource.skillLevel}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-border py-14">
          <h2 className="text-title">Questions</h2>
          <div className="mt-6 divide-y divide-border overflow-hidden rounded-lg border border-border">
            {faqs.map((faq) => (
              <details key={faq.q} className="group bg-surface">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-medium text-foreground hover:bg-subtle/50 [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-faint-foreground transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="px-5 pb-5 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="border-t border-border py-16 text-center">
          <h2 className="text-display text-balance">Not sure where to start?</h2>
          <p className="mx-auto mt-3 max-w-prose text-muted-foreground">
            Twelve questions, about two minutes, and you get a domain and a first step.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/quiz/">
              Take the quiz
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/domains/" variant="secondary">
              Browse all paths
            </ButtonLink>
          </div>
        </section>
      </Container>
    </SiteShell>
  );
}
