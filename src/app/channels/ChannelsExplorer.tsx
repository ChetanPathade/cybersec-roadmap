"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import channelsData from "../../../data/channels.json";
import subdomainsData from "../../../data/subdomains.json";

const domainName = new Map(subdomainsData.map((d) => [d.slug, d.name]));

/* Only offer filters for domains that actually have channels behind them. */
const availableDomains = subdomainsData.filter((domain) =>
  channelsData.some((channel) => channel.subDomain === domain.slug)
);

export function ChannelsExplorer() {
  const [selected, setSelected] = useState("all");

  const grouped = useMemo(() => {
    const visible =
      selected === "all"
        ? channelsData
        : channelsData.filter((channel) => channel.subDomain === selected);

    return availableDomains
      .map((domain) => ({
        domain,
        channels: visible.filter((channel) => channel.subDomain === domain.slug),
      }))
      .filter((group) => group.channels.length > 0);
  }, [selected]);

  const total = grouped.reduce((sum, group) => sum + group.channels.length, 0);

  return (
    <div className="py-12 sm:py-16">
      <p className="eyebrow mb-3">Filter by domain</p>
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setSelected("all")}
          aria-pressed={selected === "all"}
          className={`h-8 rounded-md border px-3 text-sm transition-colors duration-150 ${
            selected === "all"
              ? "border-foreground bg-foreground text-background"
              : "border-border text-muted-foreground hover:border-border-strong hover:text-foreground"
          }`}
        >
          All domains
        </button>
        {availableDomains.map((domain) => {
          const active = selected === domain.slug;
          return (
            <button
              key={domain.slug}
              type="button"
              onClick={() => setSelected(domain.slug)}
              aria-pressed={active}
              className={`h-8 rounded-md border px-3 text-sm transition-colors duration-150 ${
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:border-border-strong hover:text-foreground"
              }`}
            >
              {domain.name}
            </button>
          );
        })}
      </div>

      <p className="tabular mt-8 text-sm text-faint-foreground" aria-live="polite">
        {total} {total === 1 ? "channel" : "channels"}
      </p>

      <div className="mt-4 space-y-12">
        {grouped.map(({ domain, channels }) => (
          <section key={domain.slug}>
            <h2 className="border-b border-border pb-3 text-title">
              {domainName.get(domain.slug) ?? domain.slug}
            </h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {channels.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-interactive group flex flex-col p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
                      {channel.name}
                    </h3>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-faint-foreground transition-colors duration-150 group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {channel.description}
                  </p>
                  {channel.subscriberRange && (
                    <p className="tabular mt-4 border-t border-border pt-3 text-xs text-faint-foreground">
                      {channel.subscriberRange} subscribers
                    </p>
                  )}
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
