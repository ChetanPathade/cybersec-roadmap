import Link from "next/link";
import {
  AlertTriangle, ArrowUpRight, Blend, Brain, Bug, Cloud, Cpu, Eye, FileCheck,
  GitBranch, Globe, Lock, Monitor, Network, Search, Shield, ShieldCheck,
  Smartphone, Swords, Target, Users, Wifi,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { accentStyle } from "@/lib/domainStyles";
import subdomains from "../../../data/subdomains.json";
import resources from "../../../data/resources.json";

const iconMap: Record<string, LucideIcon> = {
  Network, Target, Globe, Cloud, Monitor, Shield, Search, AlertTriangle, Bug,
  Lock, FileCheck, Users, Eye, Cpu, Swords, ShieldCheck, Blend, Wifi,
  Smartphone, GitBranch, Brain,
};

type Counts = { beginner: number; intermediate: number; advanced: number; total: number };

const countsBySlug = resources.reduce<Record<string, Counts>>((acc, resource) => {
  const entry = (acc[resource.subDomain] ??= {
    beginner: 0,
    intermediate: 0,
    advanced: 0,
    total: 0,
  });
  if (resource.skillLevel in entry) {
    entry[resource.skillLevel as keyof Omit<Counts, "total">] += 1;
  }
  entry.total += 1;
  return acc;
}, {});

const emptyCounts: Counts = { beginner: 0, intermediate: 0, advanced: 0, total: 0 };

/** Three proportional segments: how much of this path sits at each level. */
function LevelBar({ counts }: { counts: Counts }) {
  const total = counts.total || 1;
  const segments = [
    { key: "beginner", value: counts.beginner, className: "bg-level-beginner" },
    { key: "intermediate", value: counts.intermediate, className: "bg-level-intermediate" },
    { key: "advanced", value: counts.advanced, className: "bg-level-advanced" },
  ];

  return (
    <div
      className="flex h-1.5 gap-0.5 overflow-hidden rounded-full"
      role="img"
      aria-label={`${counts.beginner} beginner, ${counts.intermediate} intermediate, ${counts.advanced} advanced`}
    >
      {segments.map((segment) => (
        <span
          key={segment.key}
          className={`${segment.className} first:rounded-l-full last:rounded-r-full`}
          style={{ width: `${(segment.value / total) * 100}%` }}
        />
      ))}
    </div>
  );
}

function DomainCard({ domain }: { domain: (typeof subdomains)[number] }) {
  const Icon = iconMap[domain.icon] ?? Shield;
  const counts = countsBySlug[domain.slug] ?? emptyCounts;

  return (
    <Link
      href={`/domains/${domain.slug}`}
      className="card-lift accent-scope reveal group relative flex flex-col overflow-hidden p-5"
      style={accentStyle(domain.slug)}
    >
      {/* Tint that blooms from the corner on hover. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "hsl(var(--card-accent) / 0.35)" }}
      />

      <div className="relative flex items-start justify-between gap-3">
        <span
          className="flex h-9 w-9 items-center justify-center rounded-lg transition-colors duration-200"
          style={{
            background: "hsl(var(--card-accent) / 0.12)",
            color: "hsl(var(--card-accent))",
          }}
        >
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>

        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-faint-foreground opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
          aria-hidden="true"
        />
      </div>

      <h3 className="relative mt-4 text-[15px] font-semibold tracking-tight text-foreground">
        {domain.name}
      </h3>

      <p className="relative mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {domain.description}
      </p>

      <div className="relative mt-5">
        <LevelBar counts={counts} />
        <div className="mt-2.5 flex items-center justify-between text-xs text-faint-foreground">
          <span className="tabular">
            {counts.beginner} · {counts.intermediate} · {counts.advanced}
          </span>
          <span className="tabular font-medium text-muted-foreground">
            {counts.total} resources
          </span>
        </div>
      </div>
    </Link>
  );
}

export function SubDomainGrid({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section className={showHeading ? "border-b border-border py-20 sm:py-24" : "py-12 sm:py-16"}>
      <Container width="wide">
        {showHeading && (
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="chip">
                <span className="text-muted-foreground">Domains</span>
              </span>
              <h2 className="mt-5 text-display text-balance">
                Twenty-one specialisms,{" "}
                <span className="text-gradient">one consistent structure.</span>
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                Every domain is graded beginner through advanced, each level with
                at least three vetted resources. The bar on each card shows how
                that path is weighted.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-4 text-xs text-faint-foreground">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-level-beginner" aria-hidden="true" />
                Beginner
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-level-intermediate" aria-hidden="true" />
                Intermediate
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-level-advanced" aria-hidden="true" />
                Advanced
              </span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {subdomains.map((domain) => (
            <DomainCard key={domain.id} domain={domain} />
          ))}
        </div>
      </Container>
    </section>
  );
}
