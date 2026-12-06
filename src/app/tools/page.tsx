import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { pageMeta } from "@/lib/site";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import toolsData from "../../../data/tools.json";
import {
  TOOL_GROUP_ORDER,
  groupInOrder,
  toolStatusLabel,
  type ToolStatus,
} from "@/lib/catalog";

const title = "Tools";
const description =
  "Security tools grouped by function, with open-source status and free alternatives noted for each.";

export const metadata: Metadata = {
  title,
  description,
  ...pageMeta("/tools/", title, description),
};

type Tool = (typeof toolsData)[number] & { group?: string; status?: string };

/* Category order follows the shape of an engagement: look, break, defend, understand. */
const categories: { id: string; label: string; blurb: string }[] = [
  { id: "reconnaissance", label: "Reconnaissance", blurb: "Mapping what exists before touching it." },
  { id: "exploitation", label: "Exploitation", blurb: "Proving a weakness is real." },
  { id: "red-team", label: "Red team", blurb: "Adversary simulation and post-exploitation." },
  { id: "defense", label: "Defense", blurb: "Detection, hardening and monitoring." },
  { id: "analysis", label: "Analysis", blurb: "Taking artefacts apart to understand them." },
  { id: "forensics", label: "Forensics", blurb: "Recovering and preserving evidence." },
  { id: "cloud-security", label: "Cloud security", blurb: "Auditing cloud accounts and workloads." },
  { id: "osint", label: "OSINT", blurb: "Open sources, gathered systematically." },
  { id: "mobile-security", label: "Mobile security", blurb: "Testing iOS and Android applications." },
  { id: "ai-security", label: "AI security", blurb: "Attacking, guarding and auditing AI systems, plus AI that does security work." },
  { id: "automation", label: "Automation", blurb: "Wiring the rest of it together." },
];

const grouped = toolsData.reduce<Record<string, Tool[]>>((acc, tool) => {
  (acc[tool.category] ??= []).push(tool);
  return acc;
}, {});

const openSourceCount = toolsData.filter((t) => t.isOpenSource).length;

export default function ToolsPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Tools"
        title={
          <>
            The software the work is{" "}
            <span className="text-gradient">actually done with.</span>
          </>
        }
        description="Grouped by what you would reach for them to do, not by vendor. Open-source status is marked on every entry, and where a tool is commercial, the closest free substitute is named."
        meta={[
          { value: String(toolsData.length), label: "Tools" },
          { value: String(openSourceCount), label: "Open source" },
          { value: String(categories.length), label: "Categories" },
        ]}
      />

      <Container>
        <div className="py-12 sm:py-16">
          {categories
            .filter((category) => grouped[category.id]?.length)
            .map((category) => {
              const tools = grouped[category.id];

              return (
                <section key={category.id} className="mb-16 last:mb-0">
                  <div className="flex flex-col gap-1 border-b border-border pb-5 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h2 className="text-title">{category.label}</h2>
                      <p className="mt-1.5 text-sm text-muted-foreground">
                        {category.blurb}
                      </p>
                    </div>
                    <span className="tabular text-sm text-faint-foreground">
                      {tools.length} {tools.length === 1 ? "tool" : "tools"}
                    </span>
                  </div>

                  {groupInOrder(tools, (t) => t.group, TOOL_GROUP_ORDER).map((section) => (
                  <div key={section.label ?? "all"}>
                  {section.label && (
                    <h3 className="mt-8 flex items-baseline gap-2 text-sm font-semibold text-foreground">
                      {section.label}
                      <span className="tabular text-xs font-normal text-faint-foreground">
                        {section.items.length}
                      </span>
                    </h3>
                  )}
                  <div className={`grid gap-4 sm:grid-cols-2 ${section.label ? "mt-3" : "mt-6"}`}>
                    {section.items.map((tool) => (
                      <a
                        key={tool.id}
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="surface-interactive group flex flex-col p-5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
                            {tool.name}
                          </h3>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-faint-foreground transition-colors duration-150 group-hover:text-foreground"
                            aria-hidden="true"
                          />
                        </div>

                        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                          {tool.description}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          {tool.isOpenSource && <Badge>Open source</Badge>}
                          {tool.isFree && !tool.isOpenSource && <Badge>Free</Badge>}
                          {!tool.isFree && tool.freeAlternative && (
                            <Badge tone="outline">Free alternative: {tool.freeAlternative}</Badge>
                          )}
                          {tool.status && toolStatusLabel[tool.status as ToolStatus] && (
                            <Badge tone="outline">{toolStatusLabel[tool.status as ToolStatus]}</Badge>
                          )}
                        </div>
                      </a>
                    ))}
                  </div>
                  </div>
                  ))}
                </section>
              );
            })}
        </div>
      </Container>
    </SiteShell>
  );
}
