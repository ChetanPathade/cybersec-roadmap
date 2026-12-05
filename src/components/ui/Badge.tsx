import { ReactNode } from "react";
import type { SkillLevel } from "@/types";

const base =
  "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium whitespace-nowrap";

const levelStyles: Record<SkillLevel, string> = {
  beginner: "bg-level-beginner-bg text-level-beginner",
  intermediate: "bg-level-intermediate-bg text-level-intermediate",
  advanced: "bg-level-advanced-bg text-level-advanced",
};

/** Skill level is the one place colour carries meaning rather than decoration. */
export function LevelBadge({ level }: { level: SkillLevel }) {
  return (
    <span className={`${base} ${levelStyles[level]} capitalize`}>{level}</span>
  );
}

type Tone = "neutral" | "outline" | "accent";

const toneStyles: Record<Tone, string> = {
  neutral: "bg-subtle text-muted-foreground",
  outline: "border border-border text-muted-foreground",
  accent: "bg-primary-subtle text-primary",
};

export function Badge({
  children,
  tone = "neutral",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return <span className={`${base} ${toneStyles[tone]} ${className}`}>{children}</span>;
}
