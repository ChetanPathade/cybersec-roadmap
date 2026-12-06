import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { pageMeta } from "@/lib/site";
import interviewData from "../../../data/interview.json";
import authorData from "../../../data/author.json";

const suggestQuestionUrl = `${authorData.githubUrl.replace(/\/$/, "")}/issues/new?template=4-interview-question.yml`;

const title = "Interview prep";
const description =
  "What cybersecurity interviews actually ask, by role: the interview format, sample technical, scenario and behavioural questions, hands-on tasks and tips.";

export const metadata: Metadata = {
  title,
  description,
  ...pageMeta("/interview/", title, description),
};

interface InterviewRole {
  id: string;
  title: string;
  domainSlug: string;
  format: string[];
  topics: string[];
  questions: { technical: string[]; scenario: string[]; behavioural: string[] };
  handsOn: string[];
  tips: string[];
  mistakes: string[];
}

const interviewRoles = interviewData as InterviewRole[];

const questionGroups = [
  { key: "technical", label: "Technical" },
  { key: "scenario", label: "Scenario" },
  { key: "behavioural", label: "Behavioural" },
] as const;

function Dashes({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
          <span className="mt-2 h-px w-3 shrink-0 bg-border-strong" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="eyebrow mb-3">{label}</h3>
      {children}
    </div>
  );
}

const generalAdvice = [
  "Practise explaining technical concepts in plain language. Most interviews assess communication alongside knowledge, and the two are scored together.",
  "Build a home lab and write up what you did. Documented hands-on work carries further than a list of courses completed.",
  "Follow recent breaches, CVEs and the CISA Known Exploited Vulnerabilities catalogue. Being asked what you made of last month's incident is common, and it is a fast read on whether you pay attention.",
  "Be ready to walk through your method, not just your conclusion. How you approach an unfamiliar problem is usually the thing being tested.",
];

export default function InterviewPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Interview prep"
        title={<>What they actually ask, <span className="text-gradient">by role.</span></>}
        description={`${interviewRoles.length} roles, each with how the interview usually runs, the topics that come up, sample questions, hands-on tasks and the mistakes that cost offers. Questions are representative, not leaked: use them to practise explaining your reasoning.`}
      />

      <Container>
        <div className="py-12 sm:py-16">
          <nav aria-label="Roles" className="flex flex-wrap gap-2">
            {interviewRoles.map((role) => (
              <a
                key={role.id}
                href={`#${role.id}`}
                className="rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground transition-colors duration-150 hover:border-border-strong hover:text-foreground"
              >
                {role.title}
              </a>
            ))}
          </nav>

          <div className="mt-10 space-y-4">
            {interviewRoles.map((role) => (
              <section key={role.id} id={role.id} className="surface scroll-mt-24 p-6 sm:p-8">
                <h2 className="text-lg font-semibold tracking-tight">{role.title}</h2>

                <div className="mt-6 grid gap-8 lg:grid-cols-2">
                  <Block label="How the interview usually runs">
                    <ol className="space-y-2.5">
                      {role.format.map((step, index) => (
                        <li key={step} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                          <span className="tabular w-4 shrink-0 text-xs leading-6 text-faint-foreground">
                            {index + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </Block>
                  <Block label="Topics that come up">
                    <Dashes items={role.topics} />
                  </Block>
                </div>

                <div className="mt-8">
                  <h3 className="eyebrow mb-3">Sample questions</h3>
                  <div className="grid gap-px overflow-hidden rounded-md border border-border bg-border lg:grid-cols-3">
                    {questionGroups.map((group) => (
                      <div key={group.key} className="bg-background p-4">
                        <p className="text-xs font-medium text-foreground">{group.label}</p>
                        <ul className="mt-3 space-y-2.5">
                          {role.questions[group.key].map((question) => (
                            <li key={question} className="text-sm leading-relaxed text-muted-foreground">
                              {question}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 grid gap-8 md:grid-cols-3">
                  <Block label="Hands-on tasks">
                    <Dashes items={role.handsOn} />
                  </Block>
                  <Block label="Tips">
                    <Dashes items={role.tips} />
                  </Block>
                  <Block label="Common mistakes">
                    <Dashes items={role.mistakes} />
                  </Block>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <Link
                    href={`/domains/${role.domainSlug}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground"
                  >
                    <span className="link-underline">Learning path</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <a
                    href={`${suggestQuestionUrl}&role=${encodeURIComponent(role.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
                  >
                    Asked something not listed? Add it →
                  </a>
                </div>
              </section>
            ))}
          </div>

          <section className="mt-16 border-t border-border pt-10">
            <h2 className="text-title">Four things that apply to every role</h2>
            <ol className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
              {generalAdvice.map((advice, index) => (
                <li key={advice} className="bg-background p-6">
                  <span className="tabular text-sm font-medium text-faint-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {advice}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </Container>
    </SiteShell>
  );
}
