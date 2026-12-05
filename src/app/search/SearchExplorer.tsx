"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Fuse from "fuse.js";
import { ArrowUpRight, Search as SearchIcon } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import resourcesData from "../../../data/resources.json";
import certificationsData from "../../../data/certifications.json";
import channelsData from "../../../data/channels.json";
import toolsData from "../../../data/tools.json";
import subdomainsData from "../../../data/subdomains.json";

type ItemKind = "resource" | "certification" | "tool" | "channel" | "domain";

type IndexedItem = {
  id: string;
  kind: ItemKind;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  external: boolean;
  keywords: string;
};

const kindLabels: Record<ItemKind, string> = {
  resource: "Resource",
  certification: "Certification",
  tool: "Tool",
  channel: "Channel",
  domain: "Domain",
};

const domainName = new Map(subdomainsData.map((d) => [d.slug, d.name]));

/* One flat index over everything on the site, built once at module scope. */
const index: IndexedItem[] = [
  ...subdomainsData.map((domain) => ({
    id: `domain-${domain.id}`,
    kind: "domain" as const,
    title: domain.name,
    subtitle: "Learning path",
    description: domain.description,
    href: `/domains/${domain.slug}`,
    external: false,
    keywords: domain.prerequisites.join(" "),
  })),
  ...resourcesData.map((resource) => ({
    id: `resource-${resource.id}`,
    kind: "resource" as const,
    title: resource.title,
    subtitle: `${domainName.get(resource.subDomain) ?? resource.subDomain} · ${resource.platform}`,
    description: resource.description,
    href: resource.url,
    external: true,
    keywords: [resource.type, resource.skillLevel, ...(resource.tags ?? [])].join(" "),
  })),
  ...certificationsData.map((cert) => ({
    id: `cert-${cert.id}`,
    kind: "certification" as const,
    title: cert.name,
    subtitle: cert.organization,
    description: cert.description,
    href: cert.url,
    external: true,
    keywords: `${cert.examFormat} ${cert.difficultyLevel}`,
  })),
  ...toolsData.map((tool) => ({
    id: `tool-${tool.id}`,
    kind: "tool" as const,
    title: tool.name,
    subtitle: tool.category.replace(/-/g, " "),
    description: tool.description,
    href: tool.url,
    external: true,
    keywords: tool.subDomains.join(" "),
  })),
  ...channelsData.map((channel) => ({
    id: `channel-${channel.id}`,
    kind: "channel" as const,
    title: channel.name,
    subtitle: domainName.get(channel.subDomain) ?? channel.subDomain,
    description: channel.description,
    href: channel.url,
    external: true,
    keywords: "youtube video channel",
  })),
];

const fuse = new Fuse(index, {
  keys: [
    { name: "title", weight: 0.5 },
    { name: "description", weight: 0.3 },
    { name: "subtitle", weight: 0.1 },
    { name: "keywords", weight: 0.1 },
  ],
  threshold: 0.34,
  ignoreLocation: true,
  minMatchCharLength: 2,
});

const filters: { id: ItemKind | "all"; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "domain", label: "Domains" },
  { id: "resource", label: "Resources" },
  { id: "certification", label: "Certifications" },
  { id: "tool", label: "Tools" },
  { id: "channel", label: "Channels" },
];

export function SearchExplorer() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<ItemKind | "all">("all");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const results = useMemo(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) return [];
    const hits = fuse.search(trimmed, { limit: 60 }).map((hit) => hit.item);
    return kind === "all" ? hits : hits.filter((item) => item.kind === kind);
  }, [query, kind]);

  const hasQuery = query.trim().length >= 2;

  return (
    <div className="py-12 sm:py-16">
      <div className="relative">
        <SearchIcon
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-faint-foreground"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search resources, certifications, tools, channels…"
          aria-label="Search everything on the site"
          className="h-12 w-full rounded-xl border border-border bg-surface pl-11 pr-4 text-[15px] text-foreground shadow-e1 transition-colors duration-150 placeholder:text-faint-foreground hover:border-border-strong focus:border-primary"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {filters.map((filter) => {
          const active = kind === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setKind(filter.id)}
              aria-pressed={active}
              className={`h-8 rounded-md border px-3 text-sm transition-colors duration-150 ${
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:border-border-strong hover:text-foreground"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <p className="tabular mt-8 text-sm text-faint-foreground" aria-live="polite">
        {hasQuery
          ? `${results.length} ${results.length === 1 ? "result" : "results"}`
          : `${index.length} items indexed`}
      </p>

      {hasQuery && results.length > 0 && (
        <ul className="mt-4 divide-y divide-border overflow-hidden rounded-lg border border-border">
          {results.map((item) => {
            const content = (
              <>
                <div className="min-w-0">
                  <h2 className="flex items-start gap-1.5 text-[15px] font-medium text-foreground">
                    <span className="link-underline decoration-transparent group-hover:decoration-current">
                      {item.title}
                    </span>
                    {item.external && (
                      <ArrowUpRight
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-faint-foreground transition-colors duration-150 group-hover:text-foreground"
                        aria-hidden="true"
                      />
                    )}
                  </h2>
                  <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                  <p className="mt-1.5 text-xs capitalize text-faint-foreground">
                    {item.subtitle}
                  </p>
                </div>
                <Badge tone="outline" className="shrink-0">
                  {kindLabels[item.kind]}
                </Badge>
              </>
            );

            const className =
              "group flex flex-col-reverse items-start gap-3 p-5 transition-colors duration-150 hover:bg-subtle/60 sm:flex-row sm:items-start sm:justify-between sm:gap-8";

            return (
              <li key={item.id}>
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                  >
                    {content}
                  </a>
                ) : (
                  <Link href={item.href} className={className}>
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {hasQuery && results.length === 0 && (
        <p className="mt-4 rounded-lg border border-dashed border-border px-5 py-12 text-center text-sm text-muted-foreground">
          Nothing matched <span className="text-foreground">“{query.trim()}”</span>.
          Try a broader term, or browse{" "}
          <Link href="/domains" className="link-underline text-foreground">
            all domains
          </Link>
          .
        </p>
      )}

      {!hasQuery && (
        <div className="mt-4 rounded-lg border border-dashed border-border px-5 py-12 text-center">
          <p className="text-sm text-muted-foreground">
            Start typing to search across every domain, resource, certification,
            tool and channel on the site.
          </p>
        </div>
      )}
    </div>
  );
}
