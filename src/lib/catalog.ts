/*
 * Ordering and grouping for the resource and tool catalogues.
 *
 * Resources may carry an optional `topic` and tools an optional `group`. Large
 * tracks (AI security has 100+ entries) read as a wall of cards without them, so
 * the domain and tools pages split each list into these named sections. Values not
 * listed here still render; they simply sort after the known ones.
 */

export const TOPIC_ORDER = [
  "Frameworks & standards",
  "Governance, risk & policy",
  "Courses",
  "Red teaming & testing",
  "Prompt injection & jailbreaks",
  "Agents & MCP security",
  "Model supply chain",
  "Adversarial ML & privacy",
  "Hands-on labs & CTFs",
  "Research & blogs",
  "AI for security",
  "Curated lists & datasets",
];

export const TOOL_GROUP_ORDER = [
  "LLM red teaming & scanning",
  "Evaluation & benchmarks",
  "Guardrails & runtime defense",
  "Model supply chain",
  "MCP & agent security",
  "Adversarial ML & privacy",
  "Attack research code",
  "AI-powered security tools",
];

export type ToolStatus = "archived" | "unmaintained";

export const toolStatusLabel: Record<ToolStatus, string> = {
  archived: "Archived",
  unmaintained: "No updates in 18+ months",
};

/**
 * Splits items into ordered sections by `keyOf`. Items without a key land in a
 * single unnamed section (label `null`) placed last.
 */
export function groupInOrder<T>(
  items: T[],
  keyOf: (item: T) => string | undefined,
  order: string[]
): { label: string | null; items: T[] }[] {
  const buckets = new Map<string | null, T[]>();
  for (const item of items) {
    const key = keyOf(item) ?? null;
    const bucket = buckets.get(key);
    if (bucket) bucket.push(item);
    else buckets.set(key, [item]);
  }

  const rank = (label: string | null) => {
    if (label === null) return Number.MAX_SAFE_INTEGER;
    const index = order.indexOf(label);
    return index === -1 ? order.length : index;
  };

  return Array.from(buckets.entries())
    .sort(([a], [b]) => rank(a) - rank(b))
    .map(([label, items]) => ({ label, items }));
}
