import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { PathPreview } from "./PathPreview";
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

const promises = ["No paywalls", "No sign-up", "No affiliate links"];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      {/* Layered backdrop: brand glow, secondary glow, faded grid. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 glow-brand" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 glow-brand-soft" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid" />

      <Container width="wide" className="relative">
        <div className="grid items-center gap-14 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className="lg:col-span-6">
            <span className="chip rise rise-1">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              <span className="text-muted-foreground">
                {resources.length} resources across {subdomains.length} domains
              </span>
            </span>

            <h1 className="rise rise-2 mt-6 text-display-xl text-balance">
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

            <ul className="rise rise-5 mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              {promises.map((promise) => (
                <li
                  key={promise}
                  className="flex items-center gap-1.5 text-sm text-muted-foreground"
                >
                  <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  {promise}
                </li>
              ))}
            </ul>
          </div>

          <div className="rise rise-3 lg:col-span-6 xl:pl-6">
            <PathPreview />
          </div>
        </div>
      </Container>

      {/* Stat band anchors the fold and carries the numbers at full width. */}
      <div className="relative border-t border-border bg-surface/60 backdrop-blur-sm">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px rule-gradient" />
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
