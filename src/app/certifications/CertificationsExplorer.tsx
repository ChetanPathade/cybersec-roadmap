"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { examFormatLabel, certPrice } from "@/lib/utils";
import certificationsData from "../../../data/certifications.json";
import type { ExamFormat } from "@/types";

type Certification = (typeof certificationsData)[number];
type SortField = "name" | "costUSD" | "difficultyLevel" | "examFormat";
type SortDirection = "asc" | "desc";

const difficultyRank: Record<string, number> = {
  entry: 1,
  intermediate: 2,
  expert: 3,
};

const costBuckets = [
  { id: "all", label: "Any cost", test: () => true },
  { id: "free", label: "Free", test: (c: Certification) => c.costUSD === 0 },
  { id: "under200", label: "Under $200", test: (c: Certification) => c.costUSD > 0 && c.costUSD < 200 },
  { id: "under500", label: "$200–499", test: (c: Certification) => c.costUSD >= 200 && c.costUSD < 500 },
  { id: "500plus", label: "$500 and up", test: (c: Certification) => c.costUSD >= 500 },
];

const formatOptions: { id: ExamFormat | "all"; label: string }[] = [
  { id: "all", label: "All formats" },
  { id: "hands-on", label: "Hands-on" },
  { id: "theory-based", label: "Theory" },
  { id: "mixed", label: "Mixed" },
];

const columns: { field: SortField; label: string; align?: "right" }[] = [
  { field: "name", label: "Certification" },
  { field: "examFormat", label: "Exam format" },
  { field: "difficultyLevel", label: "Level" },
  { field: "costUSD", label: "Cost", align: "right" },
];

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (id: T) => void;
}) {
  return (
    <div>
      <p className="eyebrow mb-2.5">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => {
          const active = option.id === value;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onChange(option.id)}
              aria-pressed={active}
              className={`h-8 rounded-md border px-3 text-sm transition-colors duration-150 ${
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:border-border-strong hover:text-foreground"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function CertificationsExplorer() {
  const [examFilter, setExamFilter] = useState<ExamFormat | "all">("all");
  const [costFilter, setCostFilter] = useState("all");
  const [sortField, setSortField] = useState<SortField>("costUSD");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const rows = useMemo(() => {
    const bucket = costBuckets.find((b) => b.id === costFilter) ?? costBuckets[0];

    const result = certificationsData.filter(
      (cert) =>
        (examFilter === "all" || cert.examFormat === examFilter) && bucket.test(cert)
    );

    result.sort((a, b) => {
      let comparison = 0;
      switch (sortField) {
        case "name":
          comparison = a.name.localeCompare(b.name);
          break;
        case "costUSD":
          comparison = a.costUSD - b.costUSD;
          break;
        case "difficultyLevel":
          comparison =
            (difficultyRank[a.difficultyLevel] ?? 0) -
            (difficultyRank[b.difficultyLevel] ?? 0);
          break;
        case "examFormat":
          comparison = a.examFormat.localeCompare(b.examFormat);
          break;
      }
      // Name is the tiebreaker so equal values keep a stable, predictable order.
      if (comparison === 0) comparison = a.name.localeCompare(b.name);
      return sortDirection === "asc" ? comparison : -comparison;
    });

    return result;
  }, [examFilter, costFilter, sortField, sortDirection]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection(field === "name" ? "asc" : "asc");
    }
  };

  const ariaSort = (field: SortField) =>
    sortField === field
      ? sortDirection === "asc"
        ? ("ascending" as const)
        : ("descending" as const)
      : ("none" as const);

  return (
    <div className="py-12 sm:py-16">
      <div className="flex flex-col gap-8 sm:flex-row sm:gap-12">
        <Segmented
          label="Exam format"
          value={examFilter}
          options={formatOptions}
          onChange={setExamFilter}
        />
        <Segmented
          label="Cost"
          value={costFilter}
          options={costBuckets.map((b) => ({ id: b.id, label: b.label }))}
          onChange={setCostFilter}
        />
      </div>

      <p className="tabular mt-8 text-sm text-faint-foreground" aria-live="polite">
        {rows.length} of {certificationsData.length} certifications
      </p>

      {/* Desktop: a real comparison table with sortable columns. */}
      <div className="mt-4 hidden overflow-hidden rounded-lg border border-border md:block">
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">
            Cybersecurity certifications compared by exam format, level and cost
          </caption>
          <thead>
            <tr className="border-b border-border bg-subtle/60">
              {columns.map((column) => (
                <th
                  key={column.field}
                  scope="col"
                  aria-sort={ariaSort(column.field)}
                  className={`px-5 py-3 font-medium ${
                    column.align === "right" ? "text-right" : "text-left"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleSort(column.field)}
                    className={`inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.1em] transition-colors duration-150 hover:text-foreground ${
                      sortField === column.field
                        ? "text-foreground"
                        : "text-faint-foreground"
                    }`}
                  >
                    {column.label}
                    {sortField === column.field ? (
                      sortDirection === "asc" ? (
                        <ChevronUp className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3 w-3" aria-hidden="true" />
                      )
                    ) : (
                      <span className="h-3 w-3" aria-hidden="true" />
                    )}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((cert) => (
              <tr key={cert.id} className="transition-colors duration-150 hover:bg-subtle/60">
                <td className="px-5 py-4">
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-start gap-1.5 font-medium text-foreground"
                  >
                    <span className="link-underline decoration-transparent group-hover:decoration-current">
                      {cert.name}
                    </span>
                    <ArrowUpRight
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-faint-foreground transition-colors duration-150 group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </a>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {cert.organization}
                  </p>
                </td>
                <td className="px-5 py-4">
                  <Badge tone="outline">{examFormatLabel(cert.examFormat)}</Badge>
                </td>
                <td className="px-5 py-4 capitalize text-muted-foreground">
                  {cert.difficultyLevel}
                </td>
                <td className="tabular px-5 py-4 text-right font-medium text-foreground">
                  {cert.isFree ? "Free" : certPrice(cert)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: the same data as stacked rows. */}
      <ul className="mt-4 divide-y divide-border overflow-hidden rounded-lg border border-border md:hidden">
        {rows.map((cert) => (
          <li key={cert.id}>
            <a
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-5 transition-colors duration-150 hover:bg-subtle/60"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="text-[15px] font-medium text-foreground">
                    {cert.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {cert.organization}
                  </p>
                </div>
                <span className="tabular shrink-0 text-sm font-medium">
                  {cert.isFree ? "Free" : certPrice(cert)}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <Badge tone="outline">{examFormatLabel(cert.examFormat)}</Badge>
                <span className="text-xs capitalize text-faint-foreground">
                  {cert.difficultyLevel}
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>

      {rows.length === 0 && (
        <p className="mt-4 rounded-lg border border-dashed border-border px-5 py-10 text-center text-sm text-muted-foreground">
          No certifications match these filters.
        </p>
      )}
    </div>
  );
}
