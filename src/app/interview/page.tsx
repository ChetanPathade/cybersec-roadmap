import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { pageMeta } from "@/lib/site";

const title = "Interview prep";
const description =
  "What cybersecurity interviews actually ask, organised by role, with the learning path behind each topic.";

export const metadata: Metadata = {
  title,
  description,
  ...pageMeta("/interview/", title, description),
};

type InterviewRole = {
  title: string;
  domainSlug: string;
  topics: string[];
};

const interviewRoles: InterviewRole[] = [
  {
    title: "SOC Analyst",
    domainSlug: "soc",
    topics: [
      "SIEM tooling and log analysis — Splunk SPL, Microsoft Sentinel KQL, Elastic",
      "Incident triage and when to escalate",
      "Common attack patterns, indicators of compromise and MITRE ATT&CK mapping",
      "Network protocols and packet analysis fundamentals",
      "Detection basics — reading and tuning Sigma rules, EDR alerts and false positives",
    ],
  },
  {
    title: "Penetration Tester",
    domainSlug: "penetration-testing",
    topics: [
      "Methodology frameworks — OWASP WSTG, PTES, OSSTMM",
      "Exploitation and post-exploitation technique",
      "Active Directory attack paths — Kerberoasting, AS-REP roasting, AD CS abuse, BloodHound",
      "Report writing and communicating findings to non-specialists",
      "Tooling depth — Burp Suite, Nmap, NetExec, Impacket, Metasploit, your own scripts",
    ],
  },
  {
    title: "Application Security Engineer",
    domainSlug: "application-security",
    topics: [
      "Threat modelling and secure SDLC integration",
      "OWASP Top 10 and ASVS, and the remediation behind each entry",
      "Code review technique, static and dynamic analysis",
      "Software supply chain — dependency scanning, SBOMs, secrets in repos, CI/CD hardening",
      "Authentication, authorisation and applied cryptography",
    ],
  },
  {
    title: "Cloud Security Engineer",
    domainSlug: "cloud-security",
    topics: [
      "The shared responsibility model across AWS, Azure and GCP",
      "IAM policy design and least privilege in practice",
      "Cloud identity — federation, workload identity and replacing long-lived access keys",
      "Infrastructure as code security and misconfiguration detection",
      "Container, Kubernetes and serverless security considerations",
    ],
  },
  {
    title: "Identity & Access Management Engineer",
    domainSlug: "iam",
    topics: [
      "Protocols and where they break — OAuth 2.0, OpenID Connect, SAML, Kerberos",
      "Phishing-resistant MFA, passkeys (FIDO2/WebAuthn) and conditional access",
      "Entra ID and Active Directory attacks — token theft, consent phishing, privilege escalation",
      "Zero trust, joiner-mover-leaver lifecycle and privileged access management",
    ],
  },
  {
    title: "AI Security Engineer",
    domainSlug: "ai-security",
    topics: [
      "OWASP Top 10 for LLM Applications — direct and indirect prompt injection, data leakage, excessive agency",
      "Threat modelling RAG pipelines and AI agents — tool permissions, MCP servers, data and model poisoning",
      "Red teaming models and apps with garak, PyRIT and promptfoo, mapped to MITRE ATLAS",
      "AI governance basics — NIST AI RMF, ISO/IEC 42001 and the EU AI Act",
    ],
  },
];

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
        description="Six common entry points into the field, each with the topics that reliably come up and a link to the learning path that covers them."
      />

      <Container>
        <div className="py-12 sm:py-16">
          <div className="grid gap-4 md:grid-cols-2">
            {interviewRoles.map((role) => (
              <section key={role.title} className="surface flex flex-col p-6">
                <h2 className="text-lg font-semibold tracking-tight">
                  {role.title}
                </h2>

                <ul className="mt-5 flex-1 space-y-3">
                  {role.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span
                        className="mt-2 h-px w-3 shrink-0 bg-border-strong"
                        aria-hidden="true"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/domains/${role.domainSlug}`}
                  className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground"
                >
                  <span className="link-underline">Learning path</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </section>
            ))}
          </div>

          <section className="mt-16 border-t border-border pt-10">
            <h2 className="text-title">Four things that apply to all of them</h2>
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
