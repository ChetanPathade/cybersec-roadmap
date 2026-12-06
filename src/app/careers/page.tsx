import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { pageMeta } from "@/lib/site";
import interviewData from "../../../data/interview.json";

// Interview prep lives in data/interview.json; Careers shows a teaser and links to the full section.
const interviewByTitle = new Map(interviewData.map((role) => [role.title, role]));

const title = "Career paths";
const description =
  "How cybersecurity roles progress, from entry level to lead, with indicative salary ranges and the learning path behind each track.";

export const metadata: Metadata = {
  title,
  description,
  ...pageMeta("/careers/", title, description),
};

interface CareerRole {
  title: string;
  years: string;
}

interface CareerTrack {
  name: string;
  description: string;
  domainSlug: string;
  roles: CareerRole[];
  salaryRange: string;
  salaryUrl: string;
}

const careerTracks: CareerTrack[] = [
  {
    name: "SOC Analyst",
    description:
      "Monitor, detect, and respond to security threats in real-time within a Security Operations Center. The front line of defense.",
    domainSlug: "soc",
    salaryRange: "$80K - $140K",
    salaryUrl: "https://www.glassdoor.com/Salaries/soc-analyst-salary-SRCH_KO0,11.htm",
    roles: [
      { title: "SOC Analyst L1", years: "0-2 years" },
      { title: "SOC Analyst L2", years: "2-4 years" },
      { title: "Threat Hunter", years: "4-7 years" },
      { title: "SOC Manager / Security Architect", years: "7+ years" },
    ],
  },
  {
    name: "Detection Engineer",
    description:
      "Turn threat knowledge into tested, version-controlled detections. Write and tune SIEM and EDR rules (Sigma, KQL, SPL), map coverage to MITRE ATT&CK, and treat detections as code.",
    domainSlug: "blue-teaming",
    salaryRange: "$120K - $220K",
    salaryUrl: "https://www.glassdoor.com/Salaries/detection-engineer-salary-SRCH_KO0,18.htm",
    roles: [
      { title: "SOC Analyst / Junior Detection Engineer", years: "0-2 years" },
      { title: "Detection Engineer", years: "2-4 years" },
      { title: "Senior Detection Engineer", years: "4-7 years" },
      { title: "Detection and Response Lead", years: "7+ years" },
    ],
  },
  {
    name: "Penetration Tester",
    description:
      "Simulate real-world attacks to identify vulnerabilities before malicious actors do. Offensive security at its core.",
    domainSlug: "penetration-testing",
    salaryRange: "$115K - $205K",
    salaryUrl: "https://www.glassdoor.com/Salaries/penetration-tester-salary-SRCH_KO0,18.htm",
    roles: [
      { title: "Junior Pentester", years: "0-2 years" },
      { title: "Penetration Tester", years: "2-4 years" },
      { title: "Senior Pentester", years: "4-7 years" },
      { title: "Red Team Lead / Principal", years: "7+ years" },
    ],
  },
  {
    name: "Application Security Engineer",
    description:
      "Secure software throughout the development lifecycle. Work with dev teams to find and fix vulnerabilities before deployment.",
    domainSlug: "application-security",
    salaryRange: "$135K - $200K",
    salaryUrl: "https://www.glassdoor.com/Salaries/application-security-engineer-salary-SRCH_KO0,29.htm",
    roles: [
      { title: "Junior AppSec Engineer", years: "0-2 years" },
      { title: "AppSec Engineer", years: "2-4 years" },
      { title: "Senior AppSec Engineer", years: "4-7 years" },
      { title: "Security Architect", years: "7+ years" },
    ],
  },
  {
    name: "Cloud Security Engineer",
    description:
      "Design and implement security controls for cloud infrastructure across AWS, Azure, and GCP. High demand, high growth.",
    domainSlug: "cloud-security",
    salaryRange: "$120K - $205K",
    salaryUrl: "https://www.glassdoor.com/Salaries/cloud-security-engineer-salary-SRCH_KO0,23.htm",
    roles: [
      { title: "Junior Cloud Security Engineer", years: "0-2 years" },
      { title: "Cloud Security Engineer", years: "2-4 years" },
      { title: "Senior Cloud Security Engineer", years: "4-7 years" },
      { title: "Cloud Security Architect", years: "7+ years" },
    ],
  },
  {
    name: "GRC Analyst",
    description:
      "Manage governance, risk, and compliance programs. Align security with business objectives and regulatory requirements.",
    domainSlug: "grc",
    salaryRange: "$90K - $145K",
    salaryUrl: "https://www.glassdoor.com/Salaries/grc-analyst-salary-SRCH_KO0,11.htm",
    roles: [
      { title: "GRC Analyst", years: "0-2 years" },
      { title: "Senior GRC Analyst", years: "2-5 years" },
      { title: "GRC Manager", years: "5-8 years" },
      { title: "CISO", years: "10+ years" },
    ],
  },
  {
    name: "Digital Forensics / DFIR Specialist",
    description:
      "Collect, preserve, and analyze digital evidence. Investigate breaches, support legal proceedings, and reconstruct attack timelines.",
    domainSlug: "digital-forensics",
    salaryRange: "$105K - $175K",
    salaryUrl: "https://www.glassdoor.com/Salaries/digital-forensics-analyst-salary-SRCH_KO0,25.htm",
    roles: [
      { title: "Junior Forensics Analyst", years: "0-2 years" },
      { title: "Digital Forensics Analyst", years: "2-4 years" },
      { title: "Senior DFIR Specialist", years: "4-7 years" },
      { title: "DFIR Lead / Manager", years: "7+ years" },
    ],
  },
  {
    name: "Threat Intelligence Analyst",
    description:
      "Collect, analyze, and act on information about cyber threats. Track adversaries and provide actionable intelligence to defenders.",
    domainSlug: "threat-intelligence",
    salaryRange: "$120K - $190K",
    salaryUrl: "https://www.glassdoor.com/Salaries/threat-intelligence-analyst-salary-SRCH_KO0,27.htm",
    roles: [
      { title: "Junior CTI Analyst", years: "0-2 years" },
      { title: "Threat Intelligence Analyst", years: "2-4 years" },
      { title: "Senior CTI Analyst", years: "4-7 years" },
      { title: "CTI Manager / Director", years: "7+ years" },
    ],
  },
  {
    name: "DevSecOps Engineer",
    description:
      "Integrate security into CI/CD pipelines and DevOps workflows. Automate security testing and shift security left in the SDLC.",
    domainSlug: "devsecops",
    salaryRange: "$125K - $215K",
    salaryUrl: "https://www.glassdoor.com/Salaries/devsecops-engineer-salary-SRCH_KO0,18.htm",
    roles: [
      { title: "Junior DevSecOps Engineer", years: "0-2 years" },
      { title: "DevSecOps Engineer", years: "2-4 years" },
      { title: "Senior DevSecOps Engineer", years: "4-7 years" },
      { title: "DevSecOps Architect / Director", years: "7+ years" },
    ],
  },
  {
    name: "Red Team Operator",
    description:
      "Conduct full-scope adversary simulations. Test detection, response, and resilience of entire organizations against advanced threats. The range shown is Glassdoor's figure for red team leads; the narrower \"red team operator\" title has few reports and skews toward junior and government-contract roles.",
    domainSlug: "red-teaming",
    salaryRange: "$130K - $210K",
    salaryUrl: "https://www.glassdoor.com/Salaries/us-red-team-engineer-salary-SRCH_IL.0,2_IN1_KO3,20.htm",
    roles: [
      { title: "Junior Red Teamer", years: "0-2 years" },
      { title: "Red Team Operator", years: "2-5 years" },
      { title: "Senior Red Team Operator", years: "5-8 years" },
      { title: "Red Team Lead / Director", years: "8+ years" },
    ],
  },
  {
    name: "Malware Analyst / Reverse Engineer",
    description:
      "Analyze malicious software to understand behavior, extract IOCs, and develop detections. Deep technical work at the binary level.",
    domainSlug: "malware-analysis",
    salaryRange: "$90K - $150K",
    salaryUrl: "https://www.glassdoor.com/Salaries/malware-analyst-salary-SRCH_KO0,15.htm",
    roles: [
      { title: "Junior Malware Analyst", years: "0-2 years" },
      { title: "Malware Analyst", years: "2-4 years" },
      { title: "Senior Reverse Engineer", years: "4-7 years" },
      { title: "Principal RE / Threat Research Lead", years: "7+ years" },
    ],
  },
  {
    name: "Security Architect",
    description:
      "Design secure systems and infrastructure from the ground up. Define security strategy, standards, and reference architectures for organizations.",
    domainSlug: "cloud-security",
    salaryRange: "$185K - $300K",
    salaryUrl: "https://www.glassdoor.com/Salaries/security-architect-salary-SRCH_KO0,18.htm",
    roles: [
      { title: "Security Engineer", years: "0-3 years" },
      { title: "Senior Security Engineer", years: "3-6 years" },
      { title: "Security Architect", years: "6-10 years" },
      { title: "Chief Architect / VP Security", years: "10+ years" },
    ],
  },
  {
    name: "Security Consultant",
    description:
      "Advise organizations on security strategy, assessments, and compliance. Breadth across domains with client-facing communication skills.",
    domainSlug: "grc",
    salaryRange: "$120K - $210K",
    salaryUrl: "https://www.glassdoor.com/Salaries/cyber-security-consultant-salary-SRCH_KO0,25.htm",
    roles: [
      { title: "Junior Security Consultant", years: "0-2 years" },
      { title: "Security Consultant", years: "2-5 years" },
      { title: "Senior Consultant / Manager", years: "5-8 years" },
      { title: "Principal / Director", years: "8+ years" },
    ],
  },
  {
    name: "AI / GenAI Security Engineer",
    description:
      "Secure LLM applications and AI agents: threat-model prompt injection and tool misuse, red team models, harden ML pipelines, and defend against AI-powered threats. A young specialization, so salary samples are still small.",
    domainSlug: "ai-security",
    salaryRange: "$140K - $225K",
    salaryUrl: "https://www.glassdoor.com/Salaries/ai-security-engineer-salary-SRCH_KO0,20.htm",
    roles: [
      { title: "ML Security Engineer", years: "0-2 years" },
      { title: "AI Security Engineer", years: "2-4 years" },
      { title: "Senior AI Security / AI Red Team", years: "4-7 years" },
      { title: "Head of AI Security", years: "7+ years" },
    ],
  },
];

export default function CareersPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Careers"
        title={
          <>
            Where each of these paths{" "}
            <span className="text-gradient">actually leads.</span>
          </>
        }
        description="Fourteen tracks, each shown as the progression employers tend to hire for. Salary ranges are the US 25th–75th percentile total pay on the linked Glassdoor page (self-reported, checked Dec 2026, rounded). They move often, so follow the source link before you treat any figure as a target."
        meta={[
          { value: String(careerTracks.length), label: "Tracks" },
          { value: "4", label: "Steps each" },
        ]}
      />

      <Container>
        <div className="py-12 sm:py-16">
          <div className="space-y-4">
            {careerTracks.map((track) => (
              <section key={track.name} className="surface p-6 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
                  <div className="min-w-0 max-w-2xl">
                    <h2 className="text-lg font-semibold tracking-tight">
                      {track.name}
                    </h2>
                    <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                      {track.description}
                    </p>
                  </div>

                  <div className="shrink-0 sm:text-right">
                    <p className="eyebrow">Typical range</p>
                    <p className="tabular mt-1.5 text-lg font-semibold tracking-tight text-foreground">
                      {track.salaryRange}
                    </p>
                    <a
                      href={track.salaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-1 inline-flex items-center gap-1 text-xs text-faint-foreground transition-colors duration-150 hover:text-foreground"
                    >
                      Source
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <ol className="mt-7 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
                  {track.roles.map((role, index) => (
                    <li key={role.title} className="bg-background p-4">
                      <span className="tabular text-xs text-faint-foreground">
                        Step {index + 1}
                      </span>
                      <p className="mt-1.5 text-sm font-medium text-foreground">
                        {role.title}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {role.years}
                      </p>
                    </li>
                  ))}
                </ol>

                {interviewByTitle.has(track.name) && (
                  <div className="mt-6">
                    <p className="eyebrow">In the interview, expect questions like</p>
                    <ul className="mt-3 space-y-2">
                      {[
                        interviewByTitle.get(track.name)!.questions.technical[0],
                        interviewByTitle.get(track.name)!.questions.scenario[0],
                      ].map((question) => (
                        <li key={question} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                          <span className="mt-2 h-px w-3 shrink-0 bg-border-strong" aria-hidden="true" />
                          <span>{question}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  <Link
                    href={`/domains/${track.domainSlug}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground"
                  >
                    <span className="link-underline">Learning path</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  {interviewByTitle.has(track.name) && (
                    <Link
                      href={`/interview/#${interviewByTitle.get(track.name)!.id}`}
                      className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground"
                    >
                      <span className="link-underline">Interview prep</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  )}
                </div>
              </section>
            ))}
          </div>

          <p className="mt-8 max-w-prose text-pretty text-sm leading-relaxed text-faint-foreground">
            For an official benchmark, the US Bureau of Labor Statistics puts the
            median annual wage for information security analysts at $129,180
            (May 2025), and projects much faster than average job growth.{" "}
            <a
              href="https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-muted-foreground hover:text-foreground"
            >
              BLS Occupational Outlook Handbook
            </a>
          </p>
        </div>
      </Container>
    </SiteShell>
  );
}
