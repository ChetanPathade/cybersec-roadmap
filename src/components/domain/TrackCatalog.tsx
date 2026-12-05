"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Clock, Flag, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { useProgress } from "@/hooks/useProgress";
import { useStreak } from "@/hooks/useStreak";
import { TOPIC_ORDER, groupInOrder } from "@/lib/catalog";
import type { SkillLevel } from "@/types";

export interface CatalogResource {
  id: string;
  title: string;
  url: string;
  type: string;
  platform: string;
  skillLevel: string;
  description: string;
  estimatedMinutes: number;
  lastVerified: string;
  topic?: string;
}

export interface StartHereLevel {
  intro: string;
  steps: { resource: CatalogResource; why: string }[];
}

const LEVELS: SkillLevel[] = ["beginner", "intermediate", "advanced"];

const levelMeta: Record<SkillLevel, { chip: string; bar: string; blurb: string }> = {
  beginner: {
    chip: "bg-level-beginner-bg text-level-beginner",
    bar: "bg-level-beginner",
    blurb:
      "Start here if the domain is new to you. Vocabulary, core concepts and the first hands-on steps.",
  },
  intermediate: {
    chip: "bg-level-intermediate-bg text-level-intermediate",
    bar: "bg-level-intermediate",
    blurb:
      "Assumes the beginner material. Real tooling, methodology, and practice against non-trivial targets.",
  },
  advanced: {
    chip: "bg-level-advanced-bg text-level-advanced",
    bar: "bg-level-advanced",
    blurb:
      "Depth and specialisation. Original research, complex tooling, material aimed at working practitioners.",
  },
};

const TYPE_FILTERS: { id: string; label: string }[] = [
  { id: "all", label: "All" },
  { id: "course", label: "Courses" },
  { id: "video", label: "Videos" },
  { id: "lab", label: "Labs" },
  { id: "documentation", label: "Docs" },
  { id: "article", label: "Articles" },
];

function duration(minutes: number) {
  if (!minutes) return null;
  if (minutes < 60) return `${minutes} min`;
  const hours = minutes / 60;
  return Number.isInteger(hours) ? `${hours} hr` : `${hours.toFixed(1)} hr`;
}

function verifiedLabel(date: string) {
  const d = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
}

function DoneToggle({
  done,
  onToggle,
  title,
  compact = false,
}: {
  done: boolean;
  onToggle: () => void;
  title: string;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={done}
      aria-label={done ? `Mark "${title}" as not done` : `Mark "${title}" as done`}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border text-xs font-medium transition-colors duration-150 ${
        compact ? "h-7 w-7 justify-center" : "px-2 py-1"
      } ${
        done
          ? "border-transparent bg-level-beginner-bg text-level-beginner"
          : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
      }`}
    >
      <Check className="h-3.5 w-3.5" aria-hidden="true" />
      {!compact && (done ? "Done" : "Mark done")}
    </button>
  );
}

function ResourceCard({
  resource,
  done,
  onToggle,
  reportUrl,
}: {
  resource: CatalogResource;
  done: boolean;
  onToggle: () => void;
  reportUrl: string | null;
}) {
  const checked = verifiedLabel(resource.lastVerified);
  return (
    <div className={`card-lift group relative flex flex-col p-5 ${done ? "opacity-70" : ""}`}>
      <a
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 flex-col after:absolute after:inset-0 after:rounded-xl after:content-['']"
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[15px] font-semibold leading-snug tracking-tight text-foreground">
            {resource.title}
          </h3>
          <ArrowUpRight
            className="mt-0.5 h-4 w-4 shrink-0 text-faint-foreground transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-foreground"
            aria-hidden="true"
          />
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {resource.description}
        </p>
      </a>

      <div className="relative z-10 mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-faint-foreground">
        <Badge tone="outline" className="capitalize">
          {resource.type}
        </Badge>
        <span>{resource.platform}</span>
        {duration(resource.estimatedMinutes) && (
          <span className="tabular inline-flex items-center gap-1">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {duration(resource.estimatedMinutes)}
          </span>
        )}
        <span className="ml-auto flex items-center gap-3">
          {checked && <span title="Date this link was last checked">Checked {checked}</span>}
          {reportUrl && (
            <a
              href={`${reportUrl}?title=${encodeURIComponent(`Broken or outdated link: ${resource.title}`)}&body=${encodeURIComponent(`Resource id: ${resource.id}\nURL: ${resource.url}\n\nWhat is wrong:`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-foreground"
              title="Report a broken or outdated link"
            >
              <Flag className="h-3 w-3" aria-hidden="true" />
              <span className="sr-only">Report a problem with this link</span>
            </a>
          )}
          <DoneToggle done={done} onToggle={onToggle} title={resource.title} />
        </span>
      </div>
    </div>
  );
}

export function TrackCatalog({
  slug,
  resources,
  startHere,
  hasTools,
  hasCerts,
  reportUrl,
}: {
  slug: string;
  resources: CatalogResource[];
  startHere: Partial<Record<SkillLevel, StartHereLevel>>;
  hasTools: boolean;
  hasCerts: boolean;
  reportUrl: string | null;
}) {
  const { progress, toggleStep, resetProgress, isHydrated } = useProgress(slug, resources.length);
  const { recordActivity } = useStreak();
  const [type, setType] = useState("all");
  const [topic, setTopic] = useState("all");
  const [hideDone, setHideDone] = useState(false);
  const [pathLevel, setPathLevel] = useState<SkillLevel>("beginner");

  const ids = useMemo(() => new Set(resources.map((r) => r.id)), [resources]);
  const doneSet = useMemo(
    () => new Set(progress.completedSteps.filter((id) => ids.has(id))),
    [progress.completedSteps, ids]
  );
  const doneCount = isHydrated ? doneSet.size : 0;
  const percent = resources.length ? Math.round((doneCount / resources.length) * 100) : 0;

  const toggle = (id: string) => {
    if (!doneSet.has(id)) recordActivity();
    toggleStep(id);
  };

  const topics = useMemo(() => {
    const present = Array.from(new Set(resources.map((r) => r.topic).filter(Boolean))) as string[];
    return present.sort((a, b) => {
      const ia = TOPIC_ORDER.indexOf(a);
      const ib = TOPIC_ORDER.indexOf(b);
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });
  }, [resources]);

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = { all: resources.length };
    for (const r of resources) counts[r.type] = (counts[r.type] ?? 0) + 1;
    return counts;
  }, [resources]);

  const visible = resources.filter(
    (r) =>
      (type === "all" || r.type === type) &&
      (topic === "all" || r.topic === topic) &&
      !(hideDone && doneSet.has(r.id))
  );
  const filtersActive = type !== "all" || topic !== "all" || hideDone;

  const pathLevels = LEVELS.filter((l) => startHere[l]?.steps.length);
  const activePath = startHere[pathLevel] ?? startHere[pathLevels[0]];

  const navItems = [
    ...(pathLevels.length ? [{ href: "#start-here", label: "Start here" }] : []),
    ...LEVELS.map((l) => ({ href: `#level-${l}`, label: l[0].toUpperCase() + l.slice(1) })),
    ...(hasTools ? [{ href: "#tools", label: "Tools" }] : []),
    ...(hasCerts ? [{ href: "#certifications", label: "Certifications" }] : []),
  ];

  return (
    <>
      {/* Sticky section navigation with the learner's progress through this track. */}
      <nav
        aria-label="Sections on this page"
        className="sticky top-16 z-40 -mx-4 border-b border-border bg-background/90 px-4 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
      >
        <div className="flex items-center gap-4 overflow-x-auto py-2.5 text-sm">
          <ul className="flex shrink-0 items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-md px-2.5 py-1.5 text-muted-foreground transition-colors duration-150 hover:bg-subtle hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="ml-auto flex shrink-0 items-center gap-3" aria-live="polite">
            <div className="hidden h-1.5 w-28 overflow-hidden rounded-full bg-subtle sm:block">
              <div
                className="h-full rounded-full bg-level-beginner transition-[width] duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
            <span className="tabular text-xs text-muted-foreground">
              {doneCount}/{resources.length} done
            </span>
            {doneCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm("Clear your progress for this track?")) resetProgress();
                }}
                className="text-faint-foreground transition-colors hover:text-foreground"
                title="Reset progress for this track"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">Reset progress for this track</span>
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Start here: a short, ordered path per level, chosen from the full catalogue below. */}
      {activePath && (
        <section id="start-here" className="scroll-mt-32 pt-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-title">Start here</h2>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">
                Not sure where to begin? Follow these steps in order. Everything else on the
                page is there when you want to go wider.
              </p>
            </div>
            <div role="tablist" aria-label="Path level" className="flex gap-1 rounded-lg border border-border p-1">
              {pathLevels.map((l) => (
                <button
                  key={l}
                  type="button"
                  role="tab"
                  aria-selected={(startHere[pathLevel] ? pathLevel : pathLevels[0]) === l}
                  onClick={() => setPathLevel(l)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                    (startHere[pathLevel] ? pathLevel : pathLevels[0]) === l
                      ? levelMeta[l].chip
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-5 text-sm font-medium text-foreground">{activePath.intro}</p>
          <ol className="mt-4 divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface shadow-e1">
            {activePath.steps.map(({ resource, why }, index) => {
              const done = doneSet.has(resource.id);
              return (
                <li key={resource.id} className="flex items-start gap-4 p-4 sm:p-5">
                  <span
                    className={`tabular flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                      done ? "bg-level-beginner-bg text-level-beginner" : "bg-subtle text-muted-foreground"
                    }`}
                    aria-hidden="true"
                  >
                    {done ? <Check className="h-3.5 w-3.5" /> : index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-start gap-1.5 text-[15px] font-semibold leading-snug text-foreground"
                    >
                      <span className="link-underline decoration-transparent group-hover:decoration-current">
                        {resource.title}
                      </span>
                      <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-faint-foreground" aria-hidden="true" />
                    </a>
                    <p className="mt-1 text-sm text-muted-foreground">{why}</p>
                    <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-faint-foreground">
                      <span className="capitalize">{resource.type}</span>
                      <span>{resource.platform}</span>
                      {duration(resource.estimatedMinutes) && <span>{duration(resource.estimatedMinutes)}</span>}
                    </p>
                  </div>
                  <DoneToggle done={done} onToggle={() => toggle(resource.id)} title={resource.title} compact />
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {/* Filters for the full catalogue. */}
      <div className="mt-14 flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 shadow-e1 sm:flex-row sm:flex-wrap sm:items-center">
        <span className="text-xs font-medium uppercase tracking-[0.13em] text-faint-foreground">
          All resources
        </span>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by type">
          {TYPE_FILTERS.filter((f) => typeCounts[f.id]).map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={type === f.id}
              onClick={() => setType(f.id)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                type === f.id
                  ? "border-transparent bg-primary-subtle text-primary"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {f.label} <span className="tabular opacity-70">{typeCounts[f.id]}</span>
            </button>
          ))}
        </div>
        {topics.length > 1 && (
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="sr-only sm:not-sr-only">Topic</span>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="rounded-md border border-border bg-background px-2 py-1 text-xs text-foreground"
            >
              <option value="all">All topics</option>
              {topics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
        )}
        <label className="flex items-center gap-2 text-xs text-muted-foreground sm:ml-auto">
          <input
            type="checkbox"
            checked={hideDone}
            onChange={(e) => setHideDone(e.target.checked)}
            className="h-3.5 w-3.5 accent-current"
          />
          Hide completed
        </label>
        {filtersActive && (
          <button
            type="button"
            onClick={() => {
              setType("all");
              setTopic("all");
              setHideDone(false);
            }}
            className="text-xs text-primary hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>
      {filtersActive && (
        <p className="mt-3 text-xs text-muted-foreground" aria-live="polite">
          Showing {visible.length} of {resources.length} resources.
        </p>
      )}

      <div className="pt-10">
        {LEVELS.map((level, levelIndex) => {
          const meta = levelMeta[level];
          const all = resources.filter((r) => r.skillLevel === level);
          const items = visible.filter((r) => r.skillLevel === level);
          const levelDone = all.filter((r) => doneSet.has(r.id)).length;

          return (
            <section key={level} id={`level-${level}`} className="mb-14 scroll-mt-32 last:mb-0">
              <div className="flex items-start gap-4">
                <span className="tabular mt-1 text-sm font-semibold text-faint-foreground" aria-hidden="true">
                  {String(levelIndex + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-title capitalize">{level}</h2>
                    <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${meta.chip}`}>
                      {all.length} {all.length === 1 ? "resource" : "resources"}
                    </span>
                    {levelDone > 0 && (
                      <span className="tabular text-xs text-muted-foreground">
                        {levelDone} done
                      </span>
                    )}
                  </div>
                  <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">{meta.blurb}</p>
                </div>
              </div>

              <div className={`mt-5 h-1 w-full rounded-full opacity-70 ${meta.bar}`} />

              {items.length > 0 ? (
                groupInOrder(items, (r) => r.topic, TOPIC_ORDER).map((section) => (
                  <div key={section.label ?? "all"} className="mt-6 first-of-type:mt-5">
                    {section.label && (
                      <h3 className="mb-3 flex items-baseline gap-2 text-sm font-semibold text-foreground">
                        {section.label}
                        <span className="tabular text-xs font-normal text-faint-foreground">
                          {section.items.length}
                        </span>
                      </h3>
                    )}
                    <div className="grid gap-3 lg:grid-cols-2">
                      {section.items.map((resource) => (
                        <ResourceCard
                          key={resource.id}
                          resource={resource}
                          done={doneSet.has(resource.id)}
                          onToggle={() => toggle(resource.id)}
                          reportUrl={reportUrl}
                        />
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <p className="mt-5 rounded-xl border border-dashed border-border px-5 py-10 text-center text-sm text-muted-foreground">
                  {all.length ? "No resources at this level match the current filters." : "No resources at this level yet."}
                </p>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
