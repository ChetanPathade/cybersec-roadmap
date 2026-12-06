import Link from "next/link";
import { ArrowRight, Check, GraduationCap, Layers, Route } from "lucide-react";
import { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { certPrice } from "@/lib/utils";
import certifications from "../../../data/certifications.json";
import resources from "../../../data/resources.json";
import subdomains from "../../../data/subdomains.json";
import channels from "../../../data/channels.json";
import cheatsheets from "../../../data/cheatsheets.json";
import interviewRoles from "../../../data/interview.json";
import tools from "../../../data/tools.json";

/* ---------------------------------------------------------------- visuals */

/** The grading ladder: how many resources sit at each level, across every domain. */
function LadderVisual() {
  const levels = [
    { name: "Beginner", key: "beginner", dot: "bg-level-beginner", tint: "bg-level-beginner-bg", text: "text-level-beginner", note: "Vocabulary, concepts, first hands-on steps" },
    { name: "Intermediate", key: "intermediate", dot: "bg-level-intermediate", tint: "bg-level-intermediate-bg", text: "text-level-intermediate", note: "Real tooling, methodology, non-trivial targets" },
    { name: "Advanced", key: "advanced", dot: "bg-level-advanced", tint: "bg-level-advanced-bg", text: "text-level-advanced", note: "Specialisation, research, practitioner material" },
  ] as const;

  const counts = levels.map(
    (level) => resources.filter((r) => r.skillLevel === level.key).length
  );

  return (
    <div className="surface-raised bevel overflow-hidden">
      <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
        <span className="text-sm font-medium">Across all domains</span>
        <span className="tabular text-xs text-faint-foreground">
          {resources.length} resources
        </span>
      </div>

      <ol className="divide-y divide-border">
        {levels.map((level, index) => (
          <li key={level.key} className="flex items-start gap-4 px-5 py-4">
            <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${level.dot}`} aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-3">
                <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${level.tint} ${level.text}`}>
                  {level.name}
                </span>
                <span className="tabular text-sm font-semibold">{counts[index]}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {level.note}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <p className="border-t border-border bg-subtle/50 px-5 py-3 text-xs text-muted-foreground">
        Every domain runs beginner → intermediate → advanced, with prerequisites stated at each step.
      </p>
    </div>
  );
}

/** A slice of the real certification table. */
function CertVisual() {
  const rows = [
    ...certifications.filter((c) => c.isFree).slice(0, 2),
    ...certifications
      .filter((c) => !c.isFree && c.examFormat === "hands-on")
      .sort((a, b) => a.costUSD - b.costUSD)
      .slice(0, 3),
  ];

  return (
    <div className="surface-raised bevel overflow-hidden">
      <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
        <span className="text-sm font-medium">Certifications</span>
        <span className="tabular text-xs text-faint-foreground">
          sorted by cost
        </span>
      </div>

      <table className="w-full text-sm">
        <tbody className="divide-y divide-border">
          {rows.map((cert) => (
            <tr key={cert.id}>
              <td className="px-5 py-3">
                <p className="truncate text-[13px] font-medium">{cert.name}</p>
                <p className="text-xs text-faint-foreground">{cert.organization}</p>
              </td>
              <td className="px-2 py-3">
                <span
                  className={`whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-medium ${
                    cert.examFormat === "hands-on"
                      ? "bg-level-beginner-bg text-level-beginner"
                      : "bg-subtle text-muted-foreground"
                  }`}
                >
                  {cert.examFormat === "hands-on" ? "Hands-on" : "Theory"}
                </span>
              </td>
              <td className="tabular px-5 py-3 text-right text-[13px] font-semibold">
                {cert.isFree ? "Free" : certPrice(cert)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="border-t border-border bg-subtle/50 px-5 py-3 text-xs text-muted-foreground">
        {certifications.filter((c) => c.isFree).length} of {certifications.length} cost nothing.
      </p>
    </div>
  );
}

/** What the questionnaire hands back, shown with the real domain names. */
function QuizVisual() {
  const sample = [
    { slug: "penetration-testing", match: 100 },
    { slug: "red-teaming", match: 76 },
    { slug: "web-application-security", match: 58 },
  ];

  return (
    <div className="surface-raised bevel overflow-hidden">
      <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
        <span className="text-sm font-medium">Your result</span>
        <span className="text-xs text-faint-foreground">example output</span>
      </div>

      <div className="space-y-4 p-5">
        {sample.map((item, index) => {
          const domain = subdomains.find((d) => d.slug === item.slug);
          return (
            <div key={item.slug}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="flex items-baseline gap-2.5 text-sm font-medium">
                  <span className="tabular text-xs text-faint-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {domain?.name}
                </span>
                <span className="tabular text-xs text-faint-foreground">
                  {item.match}%
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-subtle">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${item.match}%`,
                    backgroundImage:
                      "linear-gradient(90deg, hsl(var(--grad-from)), hsl(var(--grad-mid)))",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <p className="border-t border-border bg-subtle/50 px-5 py-3 text-xs text-muted-foreground">
        Twelve questions. Nothing is stored — it runs in your browser.
      </p>
    </div>
  );
}

/* --------------------------------------------------------------- sections */

function FeatureRow({
  eyebrow,
  icon,
  title,
  body,
  points,
  href,
  action,
  visual,
  flip = false,
}: {
  eyebrow: string;
  icon: ReactNode;
  title: ReactNode;
  body: string;
  points: string[];
  href: string;
  action: string;
  visual: ReactNode;
  flip?: boolean;
}) {
  return (
    <div className="reveal grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={flip ? "min-w-0 lg:order-2" : "min-w-0"}>
        <span className="chip">
          <span className="text-primary">{icon}</span>
          <span className="text-muted-foreground">{eyebrow}</span>
        </span>

        <h3 className="mt-5 text-display text-balance">{title}</h3>

        <p className="mt-4 max-w-prose text-pretty leading-relaxed text-muted-foreground">
          {body}
        </p>

        <ul className="mt-6 space-y-3">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-subtle">
                <Check className="h-3 w-3 text-primary" aria-hidden="true" />
              </span>
              {point}
            </li>
          ))}
        </ul>

        <Link
          href={href}
          className="group mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-foreground"
        >
          <span className="link-underline">{action}</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>

      <div className={flip ? "min-w-0 lg:order-1" : "min-w-0"}>{visual}</div>
    </div>
  );
}

export function GettingStarted() {
  return (
    <>
      <section className="border-b border-border py-20 sm:py-28">
        <Container width="wide">
          <div className="space-y-24 sm:space-y-32">
            <FeatureRow
              eyebrow="Structured"
              icon={<Layers className="h-3.5 w-3.5" aria-hidden="true" />}
              title={
                <>
                  Graded, so you always know{" "}
                  <span className="text-gradient">what comes next.</span>
                </>
              }
              body="Nothing here is a link dump. Each domain is split into three levels with the prerequisites stated up front, so you never open a resource that assumes knowledge nobody gave you."
              points={[
                "Beginner, intermediate and advanced in sequence",
                "At least three vetted resources at every level",
                "Prerequisites named before you start",
              ]}
              href="/domains"
              action="Browse the paths"
              visual={<LadderVisual />}
            />

            <FeatureRow
              flip
              eyebrow="Honest"
              icon={<GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />}
              title={
                <>
                  What a certification costs,{" "}
                  <span className="text-gradient">and what it proves.</span>
                </>
              }
              body="Sortable by price, format and difficulty. Hands-on exams put you in front of a live target; theory exams test recall. Knowing which is which is worth real money."
              points={[
                `${certifications.length} credentials compared side by side`,
                `${certifications.filter((c) => c.isFree).length} that genuinely cost nothing`,
                "No affiliate links, ever",
              ]}
              href="/certifications"
              action="Compare certifications"
              visual={<CertVisual />}
            />

            <FeatureRow
              eyebrow="Guided"
              icon={<Route className="h-3.5 w-3.5" aria-hidden="true" />}
              title={
                <>
                  Not sure which one?{" "}
                  <span className="text-gradient">Answer twelve questions.</span>
                </>
              }
              body="The questionnaire weighs what you enjoy against what each domain actually involves day to day, then ranks the three that fit best. No account, no email, no stored answers."
              points={[
                "Ranked shortlist rather than a single verdict",
                "Runs entirely in your browser",
                "Links straight into the matching path",
              ]}
              href="/quiz"
              action="Take the questionnaire"
              visual={<QuizVisual />}
            />
          </div>
        </Container>
      </section>

      <section className="border-b border-border py-20 sm:py-24">
        <Container width="wide">
          <div className="mb-12 max-w-2xl">
            <span className="chip">
              <span className="text-muted-foreground">Also here</span>
            </span>
            <h2 className="mt-5 text-display text-balance">
              Everything else, once you are moving.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { href: "/tools", title: "Tools", body: `${tools.length} security tools grouped by what you would reach for them to do.`, meta: `${tools.filter((t) => t.isOpenSource).length} open source` },
              { href: "/labs", title: "Labs and CTFs", body: "Sandboxed ranges where you attack, defend and investigate for real.", meta: "31 platforms" },
              { href: "/careers", title: "Career paths", body: "Role progressions from entry level onward, with indicative salary bands.", meta: "14 tracks" },
              { href: "/channels", title: "YouTube channels", body: `${channels.length} channels worth your time, sorted by the domain they cover best.`, meta: `${channels.length} channels` },
              { href: "/cheatsheets", title: "Cheat sheets", body: "Command references, parsed for reading or printed flat for the desk.", meta: `${cheatsheets.length} printable sheets` },
              { href: "/interview", title: "Interview prep", body: "Interview format, sample questions, hands-on tasks and tips for each role.", meta: `${interviewRoles.length} roles` },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="card-lift reveal group flex flex-col p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[15px] font-semibold tracking-tight">{item.title}</h3>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-faint-foreground transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
                <span className="mt-4 text-xs uppercase tracking-[0.12em] text-faint-foreground">
                  {item.meta}
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden py-20 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 glow-brand" />
        <Container width="wide" className="relative">
          <div className="surface-raised bevel relative overflow-hidden px-6 py-14 text-center sm:px-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px rule-gradient"
            />
            <h2 className="mx-auto max-w-2xl text-display text-balance">
              Start at the beginning,{" "}
              <span className="text-gradient">wherever that is for you.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-prose text-pretty leading-relaxed text-muted-foreground">
              Twenty-one paths, {resources.length} free resources, and nothing
              asking for your card details at step four.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/domains" size="lg">
                Browse all domains
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/quiz" variant="secondary" size="lg">
                Find your path
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
