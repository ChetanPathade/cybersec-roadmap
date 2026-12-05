import { ReactNode } from "react";
import { Container } from "./Container";

/**
 * Every interior page opens the same way: chip, headline, standfirst, and a
 * row of figures. The glow and grid behind it tie these pages to the homepage
 * rather than leaving them looking like a different site.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  meta,
  width = "default",
}: {
  eyebrow?: string;
  title: ReactNode;
  description: string;
  meta?: { value: string; label: string }[];
  width?: "default" | "wide" | "text";
}) {
  return (
    <div className="relative overflow-hidden border-b border-border">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 glow-brand" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid" />

      <Container width={width} className="relative">
        <div className="py-14 sm:py-20">
          {eyebrow && (
            <span className="chip rise rise-1">
              <span className="text-muted-foreground">{eyebrow}</span>
            </span>
          )}

          <h1 className="rise rise-2 mt-5 max-w-4xl text-display-lg text-balance">
            {title}
          </h1>

          <p className="rise rise-3 mt-5 max-w-prose text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>

          {meta && meta.length > 0 && (
            <dl className="rise rise-4 mt-9 flex flex-wrap gap-x-10 gap-y-4">
              {meta.map((item) => (
                <div key={item.label}>
                  <dd className="tabular text-2xl font-semibold tracking-tight text-foreground">
                    {item.value}
                  </dd>
                  <dt className="mt-0.5 text-xs uppercase tracking-[0.13em] text-faint-foreground">
                    {item.label}
                  </dt>
                </div>
              ))}
            </dl>
          )}
        </div>
      </Container>
    </div>
  );
}
