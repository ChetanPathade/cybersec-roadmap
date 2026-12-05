import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { PathPreview } from "./PathPreview";
import { CodeRain } from "@/components/effects/CodeRain";
import subdomains from "../../../data/subdomains.json";
import resources from "../../../data/resources.json";
import certifications from "../../../data/certifications.json";
import tools from "../../../data/tools.json";

const stats = [
  { value: subdomains.length, label: "Domains" },
  { value: resources.length, label: "Free resources" },
  { value: certifications.length, label: "Certifications" },
  { value: tools.length, label: "Tools" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      {/* Hero only: brand glows, code rain, faint CRT lines and one slow scan beam. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 glow-brand" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 glow-brand-soft" />
      <CodeRain className="hero-rain pointer-events-none absolute inset-0 h-full w-full" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 scanlines" />
      <div aria-hidden="true" className="scan-beam" />

      <Container width="wide" className="relative">
        <div className="grid items-center gap-14 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className="min-w-0 lg:col-span-6">
            <h1 className="rise rise-1 text-display-xl text-balance">
              Learn cybersecurity{" "}
              <span className="text-gradient">without the guesswork.</span>
            </h1>

            <p className="rise rise-3 mt-6 max-w-prose text-pretty text-lg leading-relaxed text-muted-foreground">
              Structured paths through every security domain, ordered from
              fundamentals to advanced practice — each step pointing at a
              resource that is genuinely free.
            </p>

            <div className="rise rise-4 mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/domains" size="lg">
                Browse all domains
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/quiz" variant="secondary" size="lg">
                Find your path
              </ButtonLink>
            </div>
          </div>

          <div className="rise rise-3 min-w-0 lg:col-span-6 xl:pl-6">
            <PathPreview />
          </div>
        </div>
      </Container>

      {/* Stat band anchors the fold and carries the numbers at full width. */}
      <div className="relative border-t border-border bg-surface/60 backdrop-blur-sm">
        <Container width="wide">
          <dl className="grid grid-cols-2 divide-border sm:grid-cols-4 sm:divide-x">
            {stats.map((stat) => (
              <div key={stat.label} className="px-2 py-7 text-center sm:py-8">
                <dd className="tabular text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  {stat.value}
                </dd>
                <dt className="mt-1.5 text-xs uppercase tracking-[0.14em] text-faint-foreground">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </section>
  );
}
