"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PROGRESS_STORAGE_PREFIX } from "@/hooks/useProgress";
import { useStreak } from "@/hooks/useStreak";

interface Track {
  slug: string;
  name: string;
  resourceIds: string[];
}

interface Row {
  slug: string;
  name: string;
  done: number;
  total: number;
  lastActivityAt: string;
}

/**
 * Shown only to returning learners: tracks they have started, most recent first.
 * Reads the per-track progress saved in this browser; nothing leaves the device.
 */
export function YourProgress({ tracks }: { tracks: Track[] }) {
  const [rows, setRows] = useState<Row[]>([]);
  const { streak } = useStreak();

  useEffect(() => {
    const read = () => {
      const next: Row[] = [];
      for (const track of tracks) {
        try {
          const raw = window.localStorage.getItem(`${PROGRESS_STORAGE_PREFIX}${track.slug}`);
          if (!raw) continue;
          const saved = JSON.parse(raw) as { completedSteps?: string[]; lastActivityAt?: string };
          const ids = new Set(track.resourceIds);
          const done = (saved.completedSteps ?? []).filter((id) => ids.has(id)).length;
          if (done > 0) {
            next.push({
              slug: track.slug,
              name: track.name,
              done,
              total: track.resourceIds.length,
              lastActivityAt: saved.lastActivityAt ?? "",
            });
          }
        } catch {
          // Ignore malformed entries rather than breaking the home page.
        }
      }
      next.sort((a, b) => b.lastActivityAt.localeCompare(a.lastActivityAt));
      setRows(next);
    };
    read();
    window.addEventListener("storage", read);
    return () => window.removeEventListener("storage", read);
  }, [tracks]);

  if (rows.length === 0) return null;

  return (
    <section aria-labelledby="your-progress" className="border-b border-border">
      <Container>
        <div className="py-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="your-progress" className="text-title">
              Pick up where you left off
            </h2>
            {streak.currentStreak > 0 && (
              <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                <Flame className="h-4 w-4 text-level-intermediate" aria-hidden="true" />
                <span className="tabular">{streak.currentStreak}</span>-day streak
                {streak.longestStreak > streak.currentStreak && (
                  <span className="text-faint-foreground">
                    {" "}
                    (best {streak.longestStreak})
                  </span>
                )}
              </span>
            )}
          </div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {rows.slice(0, 6).map((row) => {
              const percent = Math.round((row.done / row.total) * 100);
              return (
                <li key={row.slug}>
                  <Link
                    href={`/domains/${row.slug}#start-here`}
                    className="surface-interactive group flex flex-col gap-3 p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-foreground">{row.name}</span>
                      <ArrowRight
                        className="h-4 w-4 text-faint-foreground transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-subtle">
                      <div className="h-full rounded-full bg-level-beginner" style={{ width: `${percent}%` }} />
                    </div>
                    <span className="tabular text-xs text-muted-foreground">
                      {row.done} of {row.total} done · {percent}%
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-xs text-faint-foreground">
            Progress is saved in this browser only. Nothing is sent anywhere.
          </p>
        </div>
      </Container>
    </section>
  );
}
