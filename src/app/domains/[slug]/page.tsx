import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { accentStyle } from "@/lib/domainStyles";
import { examFormatLabel, certPrice } from "@/lib/utils";
import {
  TOOL_GROUP_ORDER,
  groupInOrder,
  toolStatusLabel,
  type ToolStatus,
} from "@/lib/catalog";
import subdomainsData from "../../../../data/subdomains.json";
import resourcesData from "../../../../data/resources.json";
import certificationsData from "../../../../data/certifications.json";
import toolsData from "../../../../data/tools.json";
import learningPathsData from "../../../../data/learningPaths.json";
import authorData from "../../../../data/author.json";
import {
  TrackCatalog,
  type CatalogResource,
  type StartHereLevel,
} from "@/components/domain/TrackCatalog";
import type { SkillLevel } from "@/types";
import { pageMeta } from "@/lib/site";

type PathFile = Record<
  string,
  Partial<Record<SkillLevel, { intro: string; steps: { resourceId: string; why: string }[] }>>
>;

/* GitHub issue forms (.github/ISSUE_TEMPLATE), linked only once author.json holds a real repository. */
const issuesUrl =
  authorData.githubUrl && !/your[-_]/i.test(authorData.githubUrl)
    ? `${authorData.githubUrl.replace(/\/$/, "")}/issues/new`
    : null;
const reportUrl = issuesUrl ? `${issuesUrl}?template=2-broken-link.yml` : null;

type Tool = (typeof toolsData)[number] & { group?: string; status?: string };

const toolCategoryLabel: Record<string, string> = {
  reconnaissance: "Reconnaissance",
  exploitation: "Exploitation",
  "red-team": "Red team",
  defense: "Defense",
  analysis: "Analysis",
  forensics: "Forensics",
  "cloud-security": "Cloud security",
  osint: "OSINT",
  "mobile-security": "Mobile security",
  "ai-security": "AI security",
  automation: "Automation",
};

export function generateStaticParams() {
  return subdomainsData.map((domain) => ({ slug: domain.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const domain = subdomainsData.find((d) => d.slug === slug);
  if (!domain) return { title: "Domain not found" };
  const title = `${domain.name} learning path`;
  return {
    title,
    description: domain.description,
    ...pageMeta(`/domains/${domain.slug}/`, title, domain.description),
  };
}

function ToolCard({ tool }: { tool: Tool }) {
  const status = tool.status as ToolStatus | undefined;
  return (
    <a
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-lift group flex flex-col p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <h4 className="text-sm font-semibold leading-snug tracking-tight text-foreground">
          {tool.name}
        </h4>
        <ArrowUpRight
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-faint-foreground transition-colors duration-150 group-hover:text-foreground"
          aria-hidden="true"
        />
      </div>
      <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-muted-foreground">
        {tool.description}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {tool.isOpenSource ? <Badge>Open source</Badge> : tool.isFree && <Badge>Free</Badge>}
        {status && toolStatusLabel[status] && (
          <Badge tone="outline">{toolStatusLabel[status]}</Badge>
        )}
      </div>
    </a>
  );
}

export default async function DomainDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const domain = subdomainsData.find((d) => d.slug === slug);
  if (!domain) return notFound();

  const domainResources: CatalogResource[] = resourcesData
    .filter((r) => r.subDomain === slug)
    .map((r) => ({
      id: r.id,
      title: r.title,
      url: r.url,
      type: r.type,
      platform: r.platform,
      skillLevel: r.skillLevel,
      description: r.description,
      estimatedMinutes: r.estimatedMinutes,
      lastVerified: r.lastVerified,
      topic: (r as { topic?: string }).topic,
    }));
  const byId = new Map(domainResources.map((r) => [r.id, r]));
  const startHere: Partial<Record<SkillLevel, StartHereLevel>> = {};
  for (const [level, path] of Object.entries((learningPathsData as PathFile)[slug] ?? {})) {
    if (!path) continue;
    const steps = path.steps
      .map((s) => ({ resource: byId.get(s.resourceId), why: s.why }))
      .filter((s): s is { resource: CatalogResource; why: string } => Boolean(s.resource));
    if (steps.length) startHere[level as SkillLevel] = { intro: path.intro, steps };
  }
  const domainTools: Tool[] = toolsData.filter((t) => t.subDomains.includes(slug));
  const toolSections = groupInOrder(
    domainTools,
    (t) => t.group ?? toolCategoryLabel[t.category] ?? t.category,
    [...TOOL_GROUP_ORDER, ...Object.values(toolCategoryLabel)]
  );
  const domainCerts = certificationsData
    .filter((c) => c.subDomains.includes(slug))
    // Hands-on credentials first: they evidence skill rather than recall.
    .sort((a, b) => {
      if (a.examFormat === b.examFormat) return a.costUSD - b.costUSD;
      return a.examFormat === "hands-on" ? -1 : b.examFormat === "hands-on" ? 1 : 0;
    });

  const related = domain.relatedDomains
    .map((slug) => subdomainsData.find((d) => d.slug === slug))
    .filter((d): d is (typeof subdomainsData)[number] => Boolean(d));

  const totalMinutes = domainResources.reduce(
    (sum, r) => sum + (r.estimatedMinutes ?? 0),
    0
  );

  return (
    <SiteShell>
      <div className="accent-scope" style={accentStyle(domain.slug)}>
        {/* Header, washed in this domain's own colour. */}
        <div className="relative overflow-hidden border-b border-border">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 55% at 15% 0%, hsl(var(--card-accent) / 0.16), transparent 70%)",
            }}
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid" />

          <Container className="relative">
            <div className="py-12 sm:py-16">
              <Link
                href="/domains"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                All domains
              </Link>

              <div className="mt-6 flex items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: "hsl(var(--card-accent))" }}
                  aria-hidden="true"
                />
                <span
                  className="text-xs font-medium uppercase tracking-[0.14em]"
                  style={{ color: "hsl(var(--card-accent))" }}
                >
                  Learning path
                </span>
              </div>

              <h1 className="mt-4 max-w-3xl text-display-lg text-balance">
                {domain.name}
              </h1>
              <p className="mt-5 max-w-prose text-pretty text-lg leading-relaxed text-muted-foreground">
                {domain.description}
              </p>

              <dl className="mt-9 flex flex-wrap gap-x-10 gap-y-4">
                <div>
                  <dd className="tabular text-2xl font-semibold tracking-tight">
                    {domainResources.length}
                  </dd>
                  <dt className="mt-0.5 text-xs uppercase tracking-[0.13em] text-faint-foreground">
                    Resources
                  </dt>
                </div>
                {domainTools.length > 0 && (
                  <div>
                    <dd className="tabular text-2xl font-semibold tracking-tight">
                      {domainTools.length}
                    </dd>
                    <dt className="mt-0.5 text-xs uppercase tracking-[0.13em] text-faint-foreground">
                      Tools &amp; repos
                    </dt>
                  </div>
                )}
                <div>
                  <dd className="tabular text-2xl font-semibold tracking-tight">
                    {domainCerts.length}
                  </dd>
                  <dt className="mt-0.5 text-xs uppercase tracking-[0.13em] text-faint-foreground">
                    Certifications
                  </dt>
                </div>
                <div>
                  <dd className="tabular text-2xl font-semibold tracking-tight">
                    {Math.round(totalMinutes / 60)}
                  </dd>
                  <dt className="mt-0.5 text-xs uppercase tracking-[0.13em] text-faint-foreground">
                    Hours of material
                  </dt>
                </div>
              </dl>

              {domain.prerequisites.length > 0 && (
                <p className="mt-8 text-sm text-muted-foreground">
                  <span className="text-faint-foreground">Start with </span>
                  {domain.prerequisites.map((p) => p.replace(/-/g, " ")).join(", ")}
                </p>
              )}
            </div>
          </Container>
        </div>

        <Container>
          <TrackCatalog
            slug={domain.slug}
            resources={domainResources}
            startHere={startHere}
            hasTools={domainTools.length > 0}
            hasCerts={domainCerts.length > 0}
            reportUrl={reportUrl}
          />

          <div className="pb-14 sm:pb-16">
            {domainTools.length > 0 && (
              <section id="tools" className="reveal mt-20 scroll-mt-32">
                <div className="border-b border-border pb-5">
                  <h2 className="text-title">Tools and open-source repos</h2>
                  <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted-foreground">
                    The software practitioners in this domain actually run. Projects that are
                    archived or have gone quiet are labelled, so you know before you clone.
                  </p>
                </div>

                {toolSections.map((section) => (
                  <div key={section.label ?? "other"} className="mt-8">
                    <h3 className="mb-3 flex items-baseline gap-2 text-sm font-semibold text-foreground">
                      {section.label ?? "Other"}
                      <span className="tabular text-xs font-normal text-faint-foreground">
                        {section.items.length}
                      </span>
                    </h3>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {section.items.map((tool) => (
                        <ToolCard key={tool.id} tool={tool} />
                      ))}
                    </div>
                  </div>
                ))}
              </section>
            )}

            {domainCerts.length > 0 && (
              <section id="certifications" className="reveal mt-20 scroll-mt-32">
                <div className="border-b border-border pb-5">
                  <h2 className="text-title">Certifications for this domain</h2>
                  <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted-foreground">
                    Hands-on exams first — those assess what you can do rather than
                    what you can recall.
                  </p>
                </div>

                <ul className="mt-6 divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface shadow-e1">
                  {domainCerts.map((cert) => (
                    <li key={cert.id}>
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col gap-3 p-5 transition-colors duration-150 hover:bg-subtle/60 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
                      >
                        <div className="min-w-0">
                          <h3 className="flex items-center gap-1.5 text-[15px] font-medium text-foreground">
                            <span className="link-underline decoration-transparent group-hover:decoration-current">
                              {cert.name}
                            </span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 shrink-0 text-faint-foreground transition-colors duration-150 group-hover:text-foreground"
                              aria-hidden="true"
                            />
                          </h3>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {cert.organization}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-4 text-sm">
                          <Badge tone="outline">{examFormatLabel(cert.examFormat)}</Badge>
                          <span
                            className={`tabular w-20 text-right font-semibold ${
                              cert.isFree ? "text-level-beginner" : "text-foreground"
                            }`}
                          >
                            {cert.isFree ? "Free" : certPrice(cert)}
                          </span>
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {issuesUrl && (
              <section className="reveal surface mt-16 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-[15px] font-semibold tracking-tight">
                    Know a free resource that belongs here?
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Suggest it for the {domain.name} track. It takes a minute and needs a GitHub account.
                  </p>
                </div>
                <a
                  href={`${issuesUrl}?template=1-suggest-resource.yml&track=${encodeURIComponent(domain.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-border px-4 text-sm font-medium text-foreground transition-colors duration-150 hover:border-border-strong"
                >
                  Suggest a resource
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </section>
            )}

            {related.length > 0 && (
              <section className="reveal mt-16 border-t border-border pt-10">
                <h2 className="eyebrow">Related domains</h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/domains/${item.slug}`}
                      className="accent-scope rounded-lg border border-border bg-surface px-3.5 py-2 text-sm text-muted-foreground shadow-e1 transition-colors duration-150 hover:text-foreground"
                      style={accentStyle(item.slug)}
                    >
                      <span
                        className="mr-2 inline-block h-1.5 w-1.5 rounded-full align-middle"
                        style={{ background: "hsl(var(--card-accent))" }}
                        aria-hidden="true"
                      />
                      {item.name}
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </Container>
      </div>
    </SiteShell>
  );
}
