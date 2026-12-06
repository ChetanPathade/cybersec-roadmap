"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, Copy, ExternalLink, Printer, Search as SearchIcon } from "lucide-react";
import cheatsheetsData from "../../../data/cheatsheets.json";
import subdomains from "../../../data/subdomains.json";

interface CheatsheetData {
  id: string;
  title: string;
  subdomain: string;
  description: string;
  /** Tool name(s) and version the commands were checked against, e.g. "Nmap 7.95". */
  checkedAgainst: string;
  /** ISO date the sheet was last checked against official docs. */
  lastChecked: string;
  docs: { label: string; url: string }[];
  content: string;
}

type ParsedLine =
  | { type: "header"; text: string }
  | { type: "command"; text: string }
  | { type: "description"; text: string }
  | { type: "empty"; text: "" };

// Sheets live in data/cheatsheets.json so they can be edited like every other resource.
const cheatsheets = cheatsheetsData as CheatsheetData[];

const trackNames = new Map(subdomains.map((d) => [d.slug, d.name]));

function checkedLabel(iso: string) {
  const date = new Date(`${iso}T00:00:00Z`);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
}

function parseContent(content: string): ParsedLine[] {
  const lines = content.split("\n");
  const parsed: ParsedLine[] = [];

  for (const line of lines) {
    const trimmed = line.trim();

    // Skip separator lines (═ or ─ only)
    if (/^[═─]+$/.test(trimmed) && trimmed.length > 4) {
      continue;
    }

    // Section header: ALL CAPS lines (with allowed punctuation/digits)
    if (/^[A-Z][A-Z0-9 /():\-.,&#+_*]+$/.test(trimmed) && trimmed.length > 3) {
      parsed.push({ type: "header", text: trimmed });
      continue;
    }

    // Empty line
    if (trimmed === "") {
      parsed.push({ type: "empty", text: "" });
      continue;
    }

    // Indented line = description / helper text
    if (line.startsWith("    ") || line.startsWith("\t")) {
      parsed.push({ type: "description", text: trimmed });
      continue;
    }

    // Check if line has command + description separated by 2+ spaces
    const splitMatch = trimmed.match(/^(.+?)\s{2,}(.+)$/);
    if (splitMatch) {
      parsed.push({ type: "command", text: splitMatch[1] });
      parsed.push({ type: "description", text: splitMatch[2] });
      continue;
    }

    // Everything else = command / content line
    parsed.push({ type: "command", text: line });
  }

  return parsed;
}

function CheatsheetContent({ content }: { content: string }) {
  const lines = parseContent(content);

  return (
    <div className="space-y-1">
      {lines.map((line, index) => {
        if (line.type === "header") {
          return (
            <h4
              key={index}
              className="mb-2 mt-6 border-b border-border pb-1.5 text-xs font-medium uppercase tracking-[0.14em] text-faint-foreground first:mt-0"
            >
              {line.text}
            </h4>
          );
        }

        if (line.type === "command") {
          return (
            <p
              key={index}
              className="break-words rounded bg-subtle px-3 py-1.5 font-mono text-xs leading-relaxed text-foreground [overflow-wrap:anywhere]"
            >
              {line.text}
            </p>
          );
        }

        if (line.type === "description") {
          return (
            <p key={index} className="px-3 pb-1 text-xs leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
              {line.text}
            </p>
          );
        }

        return <div key={index} className="h-2" />;
      })}
    </div>
  );
}

function ToolbarButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-3 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:border-border-strong hover:text-foreground"
    >
      {children}
    </button>
  );
}

function CheatsheetCard({ sheet }: { sheet: CheatsheetData }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(sheet.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API is unavailable over plain HTTP and in some browsers.
      const area = document.createElement("textarea");
      area.value = sheet.content;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [sheet.content]);

  const print = useCallback(() => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    // Sheets contain placeholders such as <file> and <pid>. Escape them, or the browser parses
    // them as tags and silently drops them from the printout.
    const escape = (text: string) =>
      text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    printWindow.document.write(
      `<!DOCTYPE html><html><head><title>${escape(sheet.title)}</title><style>body{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;padding:24px;line-height:1.55;color:#111}h1{font-size:16px;margin:0 0 4px;font-family:-apple-system,BlinkMacSystemFont,sans-serif;letter-spacing:-0.02em}p{font-size:11px;margin:0 0 18px;font-family:-apple-system,BlinkMacSystemFont,sans-serif;color:#555}pre{white-space:pre-wrap;word-wrap:break-word;margin:0}@media print{body{padding:12px}}</style></head><body><h1>${escape(sheet.title)}</h1><p>${escape(sheet.description)}</p><pre>${escape(sheet.content)}</pre></body></html>`
    );
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  }, [sheet]);

  return (
    <div className="surface overflow-hidden">
      <button
        type="button"
        onClick={() => setIsExpanded((open) => !open)}
        aria-expanded={isExpanded}
        className="flex w-full items-start justify-between gap-4 p-5 text-left transition-colors duration-150 hover:bg-subtle/50"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
              {sheet.title}
            </h3>
            <span className="rounded-md bg-subtle px-2 py-0.5 text-xs text-muted-foreground">
              {trackNames.get(sheet.subdomain) ?? "General"}
            </span>
          </div>
          <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-muted-foreground">
            {sheet.description}
          </p>
          {sheet.checkedAgainst && (
            <p className="mt-2 text-xs text-faint-foreground">
              Checked against {sheet.checkedAgainst} · {checkedLabel(sheet.lastChecked)}
            </p>
          )}
        </div>

        <ChevronDown
          className={`mt-1 h-4 w-4 shrink-0 text-faint-foreground transition-transform duration-200 ${
            isExpanded ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {isExpanded && (
        <div className="border-t border-border">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-subtle/40 px-5 py-2.5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
              {sheet.docs.map((doc) => (
                <a
                  key={doc.url}
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary"
                >
                  {doc.label}
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
              {trackNames.has(sheet.subdomain) && (
                <Link
                  href={`/domains/${sheet.subdomain}/`}
                  className="text-muted-foreground hover:text-primary"
                >
                  {trackNames.get(sheet.subdomain)} track →
                </Link>
              )}
            </div>
            <div className="flex items-center gap-2">
            <ToolbarButton onClick={copy}>
              {copied ? (
                <>
                  <Check className="h-3 w-3" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  Copy all
                </>
              )}
            </ToolbarButton>
            <ToolbarButton onClick={print}>
              <Printer className="h-3 w-3" aria-hidden="true" />
              Print
            </ToolbarButton>
            </div>
          </div>

          <div className="max-h-[600px] overflow-y-auto p-5">
            <CheatsheetContent content={sheet.content} />
          </div>
        </div>
      )}
    </div>
  );
}

export function CheatsheetLibrary() {
  const [query, setQuery] = useState("");

  const term = query.trim().toLowerCase();
  const visible = term
    ? cheatsheets.filter((sheet) =>
        [sheet.title, sheet.subdomain, trackNames.get(sheet.subdomain) ?? "", sheet.description, sheet.checkedAgainst]
          .join(" ")
          .toLowerCase()
          .includes(term)
      )
    : cheatsheets;

  return (
    <div className="py-12 sm:py-16">
      <div className="relative">
        <SearchIcon
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-faint-foreground"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter cheat sheets…"
          aria-label="Filter cheat sheets"
          className="h-12 w-full rounded-xl border border-border bg-surface pl-11 pr-4 text-[15px] text-foreground shadow-e1 transition-colors duration-150 placeholder:text-faint-foreground hover:border-border-strong focus:border-primary"
        />
      </div>

      <p className="tabular mt-6 text-sm text-faint-foreground" aria-live="polite">
        {visible.length} of {cheatsheets.length} sheets
      </p>

      <div className="mt-4 space-y-4">
        {visible.map((sheet) => (
          <CheatsheetCard key={sheet.id} sheet={sheet} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-4 rounded-lg border border-dashed border-border px-5 py-12 text-center text-sm text-muted-foreground">
          Nothing matches that filter.
        </p>
      )}
    </div>
  );
}
