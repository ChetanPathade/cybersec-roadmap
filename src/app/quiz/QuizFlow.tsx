"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface Question {
  text: string;
  options: { label: string; weights: Record<string, number> }[];
}

const questions: Question[] = [
  {
    text: "What excites you most about cybersecurity?",
    options: [
      {
        label: "Breaking into systems and finding weaknesses others miss",
        weights: { "penetration-testing": 3, "red-teaming": 2, "web-application-security": 1 },
      },
      {
        label: "Defending organizations and stopping attackers in real-time",
        weights: { soc: 3, "blue-teaming": 2, "incident-response": 1 },
      },
      {
        label: "Building secure software and infrastructure from the ground up",
        weights: { "application-security": 3, "devsecops": 2, "cloud-security": 1 },
      },
      {
        label: "Understanding how threats work and predicting what comes next",
        weights: { "threat-intelligence": 3, "malware-analysis": 2, "reverse-engineering": 1 },
      },
      {
        label: "Managing risk, policies, and helping organizations stay compliant",
        weights: { grc: 3, iam: 2 },
      },
      {
        label: "Securing AI systems and the LLM-powered apps everyone is shipping",
        weights: { "ai-security": 3, "application-security": 1, "red-teaming": 1 },
      },
    ],
  },
  {
    text: "How would you describe your programming experience?",
    options: [
      {
        label: "None — I prefer working with tools and processes over code",
        weights: { grc: 3, soc: 2, "threat-intelligence": 1 },
      },
      {
        label: "Basic scripting (Python, Bash, PowerShell)",
        weights: { "penetration-testing": 2, soc: 2, "cloud-security": 1, "incident-response": 1 },
      },
      {
        label: "Comfortable with web development (JavaScript, HTML, APIs)",
        weights: { "web-application-security": 3, "application-security": 2, "devsecops": 1 },
      },
      {
        label: "Strong developer — I write production code regularly",
        weights: { "application-security": 3, "devsecops": 3, "cloud-security": 1 },
      },
      {
        label: "Low-level programming (C, Assembly, binary exploitation)",
        weights: { "reverse-engineering": 3, "malware-analysis": 3, "iot-security": 2 },
      },
      {
        label: "Data science or ML (Python, notebooks, training models)",
        weights: { "ai-security": 3, "threat-intelligence": 1, "cryptography": 1 },
      },
    ],
  },
  {
    text: "Which work environment appeals to you most?",
    options: [
      {
        label: "A fast-paced SOC or war room responding to live threats",
        weights: { soc: 3, "incident-response": 3, "blue-teaming": 1 },
      },
      {
        label: "A research lab analyzing malware samples and binaries",
        weights: { "malware-analysis": 3, "reverse-engineering": 3, "digital-forensics": 1 },
      },
      {
        label: "Embedded within dev teams improving the software pipeline",
        weights: { "devsecops": 3, "application-security": 2, "cloud-security": 1 },
      },
      {
        label: "Simulating attacks on client environments as a consultant",
        weights: { "penetration-testing": 3, "red-teaming": 2, "web-application-security": 1 },
      },
      {
        label: "Working with leadership on strategy, audits, and risk frameworks",
        weights: { grc: 3, iam: 2, "threat-intelligence": 1 },
      },
      {
        label: "A hardware lab testing phones, apps, and connected devices",
        weights: { "mobile-security": 3, "iot-security": 2, "reverse-engineering": 1 },
      },
    ],
  },
  {
    text: "Which technology area interests you most?",
    options: [
      {
        label: "Networks — firewalls, protocols, traffic analysis",
        weights: { "network-security": 3, soc: 2, "penetration-testing": 1 },
      },
      {
        label: "Cloud platforms — AWS, Azure, GCP, containers",
        weights: { "cloud-security": 3, "devsecops": 2, iam: 1 },
      },
      {
        label: "Web apps — browsers, APIs, authentication systems",
        weights: { "web-application-security": 3, "application-security": 2, "penetration-testing": 1 },
      },
      {
        label: "Embedded systems — IoT devices, firmware, hardware",
        weights: { "iot-security": 3, "reverse-engineering": 2, "mobile-security": 1 },
      },
      {
        label: "Mobile — iOS, Android apps, device management",
        weights: { "mobile-security": 3, "application-security": 2, "penetration-testing": 1 },
      },
      {
        label: "AI/ML systems — LLMs, model security, prompt injection",
        weights: { "ai-security": 3, "application-security": 2, "red-teaming": 1 },
      },
    ],
  },
  {
    text: "When a security incident occurs, what role would you want to play?",
    options: [
      {
        label: "Be the first responder — triage, contain, and neutralize the threat",
        weights: { "incident-response": 3, soc: 2, "blue-teaming": 1 },
      },
      {
        label: "Dig into forensic evidence to understand exactly what happened",
        weights: { "digital-forensics": 3, "malware-analysis": 2, "incident-response": 1 },
      },
      {
        label: "Figure out the root cause and fix the vulnerability permanently",
        weights: { "application-security": 2, "penetration-testing": 2, "web-application-security": 2 },
      },
      {
        label: "Write the post-mortem report and update policies to prevent recurrence",
        weights: { grc: 3, "incident-response": 1, "threat-intelligence": 1 },
      },
      {
        label: "Study the attacker's tools and techniques for future intelligence",
        weights: { "threat-intelligence": 3, "malware-analysis": 2, "reverse-engineering": 1 },
      },
      {
        label: "Replay the attack afterwards to check our detections would catch it next time",
        weights: { "purple-teaming": 3, "blue-teaming": 1, "red-teaming": 1 },
      },
    ],
  },
  {
    text: "What's your preferred way of learning?",
    options: [
      {
        label: "Hands-on CTF challenges and hacking labs",
        weights: { "penetration-testing": 3, "web-application-security": 2, "red-teaming": 1 },
      },
      {
        label: "Taking apart software and understanding how it works internally",
        weights: { "reverse-engineering": 3, "malware-analysis": 2, "iot-security": 1 },
      },
      {
        label: "Building projects and automating workflows",
        weights: { "devsecops": 3, "cloud-security": 2, "application-security": 1 },
      },
      {
        label: "Reading threat reports, advisories, and case studies",
        weights: { "threat-intelligence": 3, grc: 2, soc: 1 },
      },
      {
        label: "Studying for certifications and frameworks (NIST, ISO, etc.)",
        weights: { grc: 3, "cloud-security": 2, iam: 1 },
      },
      {
        label: "Experimenting with AI models and agents to see how they break",
        weights: { "ai-security": 3, "red-teaming": 1, "application-security": 1 },
      },
    ],
  },
  {
    text: "Which daily activity sounds most enjoyable?",
    options: [
      {
        label: "Writing exploits and bypassing security controls",
        weights: { "penetration-testing": 3, "red-teaming": 3, "reverse-engineering": 1 },
      },
      {
        label: "Monitoring dashboards and investigating alerts",
        weights: { soc: 3, "blue-teaming": 2, "network-security": 1 },
      },
      {
        label: "Reviewing code and designing secure architectures",
        weights: { "application-security": 3, "devsecops": 2, "web-application-security": 1 },
      },
      {
        label: "Configuring IAM policies, encryption, and access controls",
        weights: { iam: 3, "cloud-security": 2, "network-security": 1 },
      },
      {
        label: "Analyzing disk images, memory dumps, and system artifacts",
        weights: { "digital-forensics": 3, "incident-response": 2, "malware-analysis": 1 },
      },
      {
        label: "Writing automation scripts for security pipelines",
        weights: { "devsecops": 3, "cloud-security": 2, "application-security": 1 },
      },
    ],
  },
  {
    text: "How do you feel about working with regulations and documentation?",
    options: [
      {
        label: "Love it — I enjoy structured frameworks and clear standards",
        weights: { grc: 3, iam: 2, "cloud-security": 1 },
      },
      {
        label: "It's fine — I can handle it when necessary",
        weights: { "cloud-security": 2, "incident-response": 1, "blue-teaming": 1 },
      },
      {
        label: "Prefer minimal paperwork — give me technical hands-on work",
        weights: { "penetration-testing": 2, "reverse-engineering": 2, "malware-analysis": 2, "red-teaming": 1 },
      },
    ],
  },
  {
    text: "Do you prefer working alone or collaborating closely with other teams?",
    options: [
      {
        label: "Solo deep-focus research and analysis",
        weights: { "malware-analysis": 2, "reverse-engineering": 2, "digital-forensics": 2, "threat-intelligence": 1 },
      },
      {
        label: "Collaborating with developers and engineering teams",
        weights: { "devsecops": 3, "application-security": 2, "cloud-security": 1 },
      },
      {
        label: "Working in a team under pressure during active incidents",
        weights: { soc: 2, "incident-response": 3, "blue-teaming": 1 },
      },
      {
        label: "Cross-functional work with legal, executives, and auditors",
        weights: { grc: 3, iam: 1, "threat-intelligence": 1 },
      },
      {
        label: "Red team engagements with a small, elite squad",
        weights: { "red-teaming": 3, "penetration-testing": 2, "purple-teaming": 1 },
      },
    ],
  },
  {
    text: "What type of problem-solving energizes you?",
    options: [
      {
        label: "Puzzle-solving — figuring out complex systems and hidden paths",
        weights: { "penetration-testing": 2, "reverse-engineering": 3, "cryptography": 2 },
      },
      {
        label: "Pattern recognition — spotting anomalies in large data sets",
        weights: { soc: 3, "threat-intelligence": 2, "digital-forensics": 1 },
      },
      {
        label: "Architecture design — building robust, scalable secure systems",
        weights: { "cloud-security": 3, "application-security": 2, "network-security": 1 },
      },
      {
        label: "Process optimization — making security repeatable and efficient",
        weights: { "devsecops": 3, grc: 2, iam: 1 },
      },
      {
        label: "Adversarial thinking — how would an attacker approach this?",
        weights: { "red-teaming": 3, "purple-teaming": 2, "penetration-testing": 1 },
      },
      {
        label: "Mathematical rigour — proving a scheme is sound or finding where it breaks",
        weights: { "cryptography": 3, "reverse-engineering": 1, "application-security": 1 },
      },
    ],
  },
  {
    text: "Where do you see yourself in 5 years?",
    options: [
      {
        label: "Leading a red team or running a pentesting consultancy",
        weights: { "red-teaming": 3, "penetration-testing": 3, "purple-teaming": 1 },
      },
      {
        label: "Managing a SOC or leading incident response for a major organization",
        weights: { soc: 2, "incident-response": 3, "blue-teaming": 2 },
      },
      {
        label: "CISO or security leadership role shaping organizational strategy",
        weights: { grc: 3, iam: 2, "cloud-security": 1 },
      },
      {
        label: "Principal security engineer building secure platforms at scale",
        weights: { "application-security": 3, "devsecops": 2, "cloud-security": 2 },
      },
      {
        label: "Threat researcher or malware analyst publishing cutting-edge findings",
        weights: { "malware-analysis": 3, "reverse-engineering": 2, "threat-intelligence": 2 },
      },
      {
        label: "Specializing in emerging tech — AI security, IoT, or quantum-safe crypto",
        weights: { "ai-security": 3, "iot-security": 2, "cryptography": 2 },
      },
    ],
  },
  {
    text: "What's your stance on offensive vs. defensive security?",
    options: [
      {
        label: "Fully offensive — I want to think like an attacker",
        weights: { "penetration-testing": 3, "red-teaming": 3, "web-application-security": 1 },
      },
      {
        label: "Mostly offensive with some defensive awareness",
        weights: { "penetration-testing": 2, "purple-teaming": 2, "web-application-security": 1 },
      },
      {
        label: "A balance of both — purple teaming mindset",
        weights: { "purple-teaming": 3, "red-teaming": 1, "blue-teaming": 1 },
      },
      {
        label: "Mostly defensive with understanding of attacker techniques",
        weights: { "blue-teaming": 2, soc: 2, "incident-response": 2 },
      },
      {
        label: "Fully defensive — I want to build impenetrable systems",
        weights: { "blue-teaming": 3, "network-security": 2, "cloud-security": 1 },
      },
      {
        label: "Neither — I'm more interested in governance and risk management",
        weights: { grc: 3, iam: 2, "cryptography": 1 },
      },
    ],
  },
];

const domainInfo: Record<string, { name: string; description: string }> = {
  "penetration-testing": {
    name: "Penetration Testing",
    description:
      "You have an offensive mindset and enjoy finding weaknesses in systems. Penetration testing involves simulating real attacks to identify and report vulnerabilities before malicious actors exploit them.",
  },
  soc: {
    name: "Security Operations (SOC)",
    description:
      "You thrive in fast-paced environments and want to be on the front lines of defense. SOC analysts monitor systems, detect threats, and respond to incidents in real-time.",
  },
  "web-application-security": {
    name: "Web Application Security",
    description:
      "You are drawn to web technologies and want to secure them. This path focuses on finding and fixing vulnerabilities in web applications, APIs, and modern frameworks.",
  },
  "cloud-security": {
    name: "Cloud Security",
    description:
      "You are excited by cloud infrastructure and want to ensure it is configured securely. Cloud security engineers protect workloads running on AWS, Azure, and GCP.",
  },
  grc: {
    name: "Governance, Risk & Compliance",
    description:
      "You think strategically about risk and enjoy aligning security with business goals. GRC professionals manage frameworks, audits, and compliance programs.",
  },
  "application-security": {
    name: "Application Security",
    description:
      "Your background positions you well to embed security into the software development lifecycle. AppSec engineers work with development teams to build secure software from the ground up.",
  },
  "network-security": {
    name: "Network Security",
    description:
      "You want to protect the backbone of digital communication. Network security professionals defend infrastructure through firewalls, IDS/IPS, VPNs, and protocol analysis.",
  },
  "digital-forensics": {
    name: "Digital Forensics",
    description:
      "You have a detective's mindset and love piecing together evidence. Digital forensics involves collecting, preserving, and analyzing digital evidence for investigations.",
  },
  "incident-response": {
    name: "Incident Response",
    description:
      "You stay calm under pressure and want to lead the charge when breaches happen. IR professionals prepare for, detect, contain, and recover from cybersecurity incidents.",
  },
  "malware-analysis": {
    name: "Malware Analysis",
    description:
      "You are fascinated by understanding how malicious software works. Malware analysts reverse-engineer threats to understand behavior, extract IOCs, and develop countermeasures.",
  },
  "reverse-engineering": {
    name: "Reverse Engineering",
    description:
      "You love taking things apart to understand how they work at the deepest level. Reverse engineers analyze binaries, firmware, and protocols without source code access.",
  },
  "red-teaming": {
    name: "Red Teaming",
    description:
      "You want to simulate real adversaries at the highest level. Red teamers conduct full-scope attack simulations to test an organization's entire security posture.",
  },
  "blue-teaming": {
    name: "Blue Teaming",
    description:
      "You want to be the ultimate defender. Blue teamers detect, prevent, and respond to attacks through hardening, monitoring, and defensive architecture.",
  },
  "purple-teaming": {
    name: "Purple Teaming",
    description:
      "You value collaboration between attackers and defenders. Purple teamers bridge offensive and defensive security to continuously improve detection and response capabilities.",
  },
  "threat-intelligence": {
    name: "Threat Intelligence",
    description:
      "You want to stay ahead of adversaries by understanding their tactics and motivations. Threat intelligence analysts track threat actors and predict emerging attacks.",
  },
  iam: {
    name: "Identity & Access Management",
    description:
      "You want to control the keys to the kingdom. IAM specialists manage authentication, authorization, SSO, MFA, and zero trust architectures.",
  },
  "cryptography": {
    name: "Cryptography",
    description:
      "You enjoy the mathematical side of security. Cryptographers implement and analyze encryption, hashing, digital signatures, and key management systems.",
  },
  "iot-security": {
    name: "IoT Security",
    description:
      "You want to secure the physical-digital frontier. IoT security specialists protect connected devices, embedded systems, and smart infrastructure.",
  },
  "mobile-security": {
    name: "Mobile Security",
    description:
      "You're passionate about securing the devices everyone carries. Mobile security engineers protect iOS and Android applications, assess mobile threats, and ensure device integrity.",
  },
  "devsecops": {
    name: "DevSecOps",
    description:
      "You want to automate security and integrate it into every stage of software delivery. DevSecOps engineers build secure CI/CD pipelines and shift security left.",
  },
  "ai-security": {
    name: "AI / GenAI Security",
    description:
      "You're excited by the frontier of AI security. This role involves securing LLM apps, RAG pipelines, and AI agents against prompt injection, data leakage, and model manipulation, and red teaming them before attackers do.",
  },
};

type Answer = Record<string, number>;

export function QuizFlow() {
  // Every answer is kept so going back can simply drop the last one.
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [finished, setFinished] = useState(false);

  const currentIndex = answers.length;
  const question = questions[Math.min(currentIndex, questions.length - 1)];
  const progress = Math.round((currentIndex / questions.length) * 100);

  const totals = answers.reduce<Record<string, number>>((acc, weights) => {
    for (const [domain, weight] of Object.entries(weights)) {
      acc[domain] = (acc[domain] ?? 0) + weight;
    }
    return acc;
  }, {});

  const ranked = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  const topThree = ranked.slice(0, 3);
  const maxScore = topThree.length > 0 ? topThree[0][1] : 1;

  const answer = (weights: Record<string, number>) => {
    const next = [...answers, weights];
    setAnswers(next);
    if (next.length === questions.length) setFinished(true);
  };

  const back = () => {
    if (finished) {
      setFinished(false);
      setAnswers((prev) => prev.slice(0, -1));
      return;
    }
    setAnswers((prev) => prev.slice(0, -1));
  };

  const restart = () => {
    setAnswers([]);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="py-12 sm:py-16">
        <p className="eyebrow">Your result</p>

        <div className="mt-8 space-y-4">
          {topThree.map(([slug, score], index) => {
            const info = domainInfo[slug];
            if (!info) return null;
            const share = Math.round((score / maxScore) * 100);

            return (
              <Link
                key={slug}
                href={`/domains/${slug}`}
                className="card-lift group block p-6 sm:p-8"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="tabular text-sm text-faint-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-title">{info.name}</h2>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-faint-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-3 max-w-prose text-pretty text-sm leading-relaxed text-muted-foreground">
                  {info.description}
                </p>

                <div className="mt-5 flex items-center gap-4">
                  <div
                    className="h-1 flex-1 overflow-hidden rounded-full bg-subtle"
                    role="img"
                    aria-label={`${share}% match`}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${share}%`,
                        backgroundImage:
                          "linear-gradient(90deg, hsl(var(--grad-from)), hsl(var(--grad-mid)))",
                      }}
                    />
                  </div>
                  <span className="tabular text-xs text-faint-foreground">
                    {share}% match
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={restart}
            className="inline-flex h-10 items-center rounded-md border border-border-strong px-4 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-subtle"
          >
            Start over
          </button>
          <Link
            href="/domains"
            className="inline-flex h-10 items-center rounded-md px-4 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:bg-subtle hover:text-foreground"
          >
            See all domains
          </Link>
        </div>

        <p className="mt-8 max-w-prose text-sm leading-relaxed text-faint-foreground">
          A questionnaire is a starting point, not a verdict. Most people end up
          working across two or three of these, and nothing here stops you
          reading a path that placed fourth.
        </p>
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-16">
      <div className="flex items-center justify-between text-sm text-faint-foreground">
        <span className="tabular">
          Question {currentIndex + 1} of {questions.length}
        </span>
        <span className="tabular">{progress}% complete</span>
      </div>

      <div
        className="mt-3 h-1 w-full overflow-hidden rounded-full bg-subtle"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Quiz progress"
      >
        <div
          className="h-full rounded-full transition-[width] duration-500"
          style={{
            width: `${progress}%`,
            backgroundImage:
              "linear-gradient(90deg, hsl(var(--grad-from)), hsl(var(--grad-mid)), hsl(var(--grad-to)))",
          }}
        />
      </div>

      <h2 className="mt-10 max-w-2xl text-title text-balance">{question.text}</h2>

      <div className="mt-8 space-y-3">
        {question.options.map((option) => (
          <button
            key={option.label}
            type="button"
            onClick={() => answer(option.weights)}
            className="card-lift group flex w-full items-center justify-between gap-4 p-5 text-left"
          >
            <span className="text-[15px] leading-relaxed text-foreground">
              {option.label}
            </span>
            <ArrowRight
              className="h-4 w-4 shrink-0 text-faint-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-foreground"
              aria-hidden="true"
            />
          </button>
        ))}
      </div>

      {currentIndex > 0 && (
        <button
          type="button"
          onClick={back}
          className="mt-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Previous question
        </button>
      )}
    </div>
  );
}
