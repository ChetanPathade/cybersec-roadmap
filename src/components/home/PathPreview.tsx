import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { accentStyle } from "@/lib/domainStyles";
import resources from "../../../data/resources.json";
import subdomains from "../../../data/subdomains.json";
import learningPaths from "../../../data/learningPaths.json";

/*
 * The hero's visual is not a stock illustration — it is the product, built from
 * the same data the real domain pages render. Nothing here is invented.
 */
const SHOWCASE_SLUG = "penetration-testing";
const SHOWCASE_LABEL = "Offensive Security";

const domain = subdomains.find((d) => d.slug === SHOWCASE_SLUG)!;
const domainResources = resources.filter((r) => r.subDomain === SHOWCASE_SLUG);

// The first steps of the track's real "Start here" path, in the recommended order.
const startHere = (learningPaths as Record<string, { beginner?: { steps: { resourceId: string }[] } }>)[
  SHOWCASE_SLUG
]?.beginner?.steps ?? [];
const beginner = startHere
  .map((step) => domainResources.find((r) => r.id === step.resourceId))
  .filter((r): r is (typeof domainResources)[number] => Boolean(r))
  .slice(0, 3);

const counts = {
  beginner: domainResources.filter((r) => r.skillLevel === "beginner").length,
  intermediate: domainResources.filter((r) => r.skillLevel === "intermediate").length,
  advanced: domainResources.filter((r) => r.skillLevel === "advanced").length,
};

function duration(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const hours = minutes / 60;
  return Number.isInteger(hours) ? `${hours} hr` : `${hours.toFixed(1)} hr`;
}

export function PathPreview() {
  return (
    <Link
      href={`/domains/${SHOWCASE_SLUG}/#start-here`}
      aria-label={`${SHOWCASE_LABEL}: start the ${domain.name} track`}
      className="group relative block rounded-xl accent-scope"
      style={accentStyle(SHOWCASE_SLUG)}
    >
      {/* Stacked card behind, to give the panel physical depth. */}
      <div
        aria-hidden="true"
        className="absolute -right-3 -top-3 hidden h-full w-full rounded-xl border border-border bg-surface-raised/60 sm:block"
      />

      <div className="surface-raised bevel relative overflow-hidden transition-colors group-hover:border-border-strong">
        {/* Accent wash across the top edge */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, hsl(var(--card-accent) / 0.7), transparent)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-48 w-48 rounded-full blur-3xl"
          style={{ background: "hsl(var(--card-accent) / 0.18)" }}
        />

        <div className="relative flex items-center justify-between gap-4 border-b border-border px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: "hsl(var(--card-accent))" }}
              aria-hidden="true"
            />
            <span className="text-sm font-semibold tracking-tight">{SHOWCASE_LABEL}</span>
            <span className="hidden text-xs text-faint-foreground sm:inline">
              · {domain.name} track
            </span>
          </div>
          <span className="tabular text-xs text-faint-foreground">
            {domainResources.length} resources
          </span>
        </div>

        <div className="flex items-center gap-1.5 border-b border-border px-5 py-3">
          <span
            className="rounded-md px-2.5 py-1 text-xs font-medium"
            style={{
              background: "hsl(var(--card-accent) / 0.12)",
              color: "hsl(var(--card-accent))",
            }}
          >
            Beginner · {counts.beginner}
          </span>
          <span className="rounded-md px-2.5 py-1 text-xs text-faint-foreground">
            Intermediate · {counts.intermediate}
          </span>
          <span className="rounded-md px-2.5 py-1 text-xs text-faint-foreground">
            Advanced · {counts.advanced}
          </span>
        </div>

        <ol className="divide-y divide-border">
          {beginner.map((resource, index) => (
            <li
              key={resource.id}
              className="flex items-start gap-4 px-5 py-3.5"
            >
              <span className="tabular mt-0.5 text-xs font-medium text-faint-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {resource.title}
                </p>
                <div className="mt-1 flex items-center gap-3 text-xs text-faint-foreground">
                  <span className="capitalize">{resource.type}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {duration(resource.estimatedMinutes)}
                  </span>
                </div>
              </div>

            </li>
          ))}
        </ol>

        <div className="flex items-center justify-between border-t border-border bg-subtle/50 px-5 py-3">
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground group-hover:text-foreground">
            Start this path
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
          <span
            className="rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider"
            style={{
              background: "hsl(var(--card-accent) / 0.12)",
              color: "hsl(var(--card-accent))",
            }}
          >
            Free
          </span>
        </div>
      </div>
    </Link>
  );
}
