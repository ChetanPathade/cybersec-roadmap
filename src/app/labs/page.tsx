import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { pageMeta } from "@/lib/site";

const title = "Labs and CTFs";
const description =
  "Hands-on ranges, wargames and CTF platforms where you can practise offensive and defensive security safely.";

export const metadata: Metadata = {
  title,
  description,
  ...pageMeta("/labs/", title, description),
};

type Platform = {
  name: string;
  url: string;
  description: string;
  difficulty: string;
  type: string;
  cost: string;
  fullyFree: boolean;
};

const platforms: Platform[] = [
  { name: "TryHackMe", url: "https://tryhackme.com", description: "Browser-based guided rooms covering offensive and defensive security, arranged into structured learning paths.", difficulty: "Beginner to intermediate", type: "Guided labs", cost: "Many rooms free; subscription for full access", fullyFree: false },
  { name: "HackTheBox", url: "https://www.hackthebox.com", description: "Realistic penetration testing machines. The Starting Point track is guided, and free accounts can play the current set of active machines.", difficulty: "Intermediate to advanced", type: "Boot2root", cost: "Starting Point Tiers 0–2, and the current active machines free; full retired library needs VIP+", fullyFree: false },
  { name: "HackTheBox Academy", url: "https://academy.hackthebox.com/catalogue", description: "Structured courses with hands-on exercises. The Tier 0 fundamentals modules (Linux, Windows, networking, web requests, Nmap) cost nothing to unlock and underpin the CPTS path.", difficulty: "Beginner to advanced", type: "Guided labs", cost: "Tier 0 modules free; subscription for the rest", fullyFree: false },
  { name: "OverTheWire", url: "https://overthewire.org/wargames/", description: "Progressive wargames teaching Linux, networking and exploitation. Bandit is the classic first stop.", difficulty: "Beginner to advanced", type: "Wargames", cost: "Free", fullyFree: true },
  { name: "picoCTF", url: "https://picoctf.org/", description: "Beginner-friendly CTF from Carnegie Mellon covering crypto, forensics, web and binary exploitation.", difficulty: "Beginner to intermediate", type: "Jeopardy CTF", cost: "Free", fullyFree: true },
  { name: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security", description: "The strongest free web application security training available anywhere, covering every major vulnerability class.", difficulty: "Beginner to advanced", type: "Web security labs", cost: "Free", fullyFree: true },
  { name: "CyberDefenders", url: "https://cyberdefenders.org/", description: "Blue team challenges spanning network and endpoint forensics, malware traffic analysis and SIEM detection.", difficulty: "Intermediate to advanced", type: "Blue team CTF", cost: "Free labs available; trial and Pro labs limited or paid", fullyFree: false },
  { name: "OWASP Juice Shop", url: "https://owasp.org/projects/juice-shop", description: "Intentionally vulnerable modern web application with over a hundred challenges beyond the OWASP Top 10.", difficulty: "Beginner to intermediate", type: "Vulnerable app", cost: "Free, self-hosted", fullyFree: true },
  { name: "CloudGoat", url: "https://github.com/RhinoSecurityLabs/cloudgoat", description: "Vulnerable-by-design AWS deployments for practising cloud exploitation and privilege escalation.", difficulty: "Intermediate to advanced", type: "Cloud labs", cost: "Free; requires your own AWS account", fullyFree: true },
  { name: "pwn.college", url: "https://pwn.college/", description: "University-built curriculum for binary exploitation, reverse engineering and systems security.", difficulty: "Beginner to advanced", type: "Binary exploitation", cost: "Free", fullyFree: true },
  { name: "CryptoHack", url: "https://cryptohack.org/", description: "Cryptography taught through interactive challenges, from classical ciphers to modern attacks.", difficulty: "Beginner to advanced", type: "Crypto CTF", cost: "Free", fullyFree: true },
  { name: "VulnHub", url: "https://www.vulnhub.com/", description: "Downloadable vulnerable virtual machines for offline penetration testing practice in your own lab. No new machines since 2022, but the archive of several hundred VMs is still free to download.", difficulty: "Intermediate to advanced", type: "Boot2root", cost: "Free", fullyFree: true },
  { name: "KC7", url: "https://kc7cyber.com/", description: "Investigate realistic intrusion scenarios using KQL queries. Created by Microsoft threat-intelligence analysts and now run by the nonprofit KC7 Foundation.", difficulty: "Beginner to intermediate", type: "Guided labs", cost: "Free", fullyFree: true },
  { name: "LetsDefend", url: "https://letsdefend.io/", description: "SOC analyst simulation with realistic alert queues and incident response exercises. Acquired by Hack The Box in September 2025; its courses and challenges are moving to HTB Academy and HTB Labs.", difficulty: "Beginner to intermediate", type: "SOC simulation", cost: "Free tier with limited alerts; new content now ships on Hack The Box", fullyFree: false },
  { name: "Root Me", url: "https://www.root-me.org/", description: "Over five hundred challenges across web, system, network, cryptography, forensics and programming.", difficulty: "Beginner to advanced", type: "Jeopardy CTF", cost: "Free", fullyFree: true },
  { name: "Gandalf by Lakera", url: "https://play.lakera.ai/gandalf", description: "Prompt injection challenge: talk a language model into revealing a secret across increasingly guarded levels.", difficulty: "Beginner to intermediate", type: "AI security", cost: "Free", fullyFree: true },
  { name: "OffSec Proving Grounds Play", url: "https://www.offsec.com/labs/individual/", description: "Community-built Linux machines in the style of the OSCP exam, run as private standalone labs.", difficulty: "Intermediate", type: "Boot2root", cost: "Play free for 3 hours a day; Practice is paid", fullyFree: false },
  { name: "Blue Team Labs Online", url: "https://blueteamlabs.online/", description: "Gamified blue team investigations covering phishing, log analysis, forensics and threat hunting, from Centri (formerly Security Blue Team).", difficulty: "Beginner to intermediate", type: "Blue team CTF", cost: "Free challenges; PRO subscription unlocks more", fullyFree: false },
  { name: "flAWS.cloud", url: "http://flaws.cloud/", description: "The classic AWS misconfiguration CTF: S3 buckets, leaked keys and over-permissive roles, solved from your browser and CLI.", difficulty: "Beginner", type: "Cloud labs", cost: "Free; no AWS account needed", fullyFree: true },
  { name: "flAWS2.cloud", url: "http://flaws2.cloud/", description: "Sequel with separate Attacker and Defender paths. The Defender path has you investigate the breach through CloudTrail logs.", difficulty: "Intermediate", type: "Cloud labs", cost: "Free", fullyFree: true },
  { name: "Wiz Cloud Security CTFs", url: "https://www.wiz.io/ctf", description: "Browser-based challenges from Wiz Research, including The Big IAM Challenge, EKS Cluster Games, K8s LAN Party, Cloud Hunting Games and the Ultimate Cloud Security Championship.", difficulty: "Intermediate to advanced", type: "Cloud labs", cost: "Free", fullyFree: true },
  { name: "Kubernetes Goat", url: "https://madhuakula.com/kubernetes-goat/", description: "Intentionally vulnerable Kubernetes cluster with guided scenarios on container escapes, RBAC, secrets and supply chain attacks.", difficulty: "Intermediate", type: "Cloud labs", cost: "Free, self-hosted", fullyFree: true },
  { name: "GOAD (Game of Active Directory)", url: "https://github.com/Orange-Cyberdefense/GOAD", description: "Multi-forest vulnerable Active Directory lab you build yourself, covering Kerberoasting, delegation abuse, ADCS and more.", difficulty: "Intermediate to advanced", type: "Vulnerable app", cost: "Free, self-hosted; needs a capable machine", fullyFree: true },
  { name: "DVWA", url: "https://github.com/digininja/DVWA", description: "Damn Vulnerable Web Application: the classic PHP and MySQL practice target with adjustable difficulty levels.", difficulty: "Beginner", type: "Vulnerable app", cost: "Free, self-hosted", fullyFree: true },
  { name: "Hextree", url: "https://www.hextree.io/hextree-x-google", description: "Android app security courses sponsored by Google, with hands-on challenges on intents, WebViews and reverse engineering.", difficulty: "Beginner to intermediate", type: "Guided labs", cost: "Google-sponsored Android courses free", fullyFree: false },
  { name: "OWASP IoTGoat", url: "https://github.com/OWASP/IoTGoat", description: "Deliberately insecure OpenWrt-based firmware for practising the OWASP IoT Top 10.", difficulty: "Intermediate", type: "Vulnerable app", cost: "Free, self-hosted", fullyFree: true },
  { name: "GRFICSv2", url: "https://github.com/Fortiphyd/GRFICSv2", description: "Virtual industrial control system range: a simulated chemical plant with PLC and HMI for OT attack and defence.", difficulty: "Advanced", type: "Guided labs", cost: "Free, self-hosted", fullyFree: true },
  { name: "Prompt Airlines", url: "https://promptairlines.com/", description: "Wiz Research CTF: manipulate an airline support chatbot into issuing a free ticket across five flags.", difficulty: "Beginner", type: "AI security", cost: "Free", fullyFree: true },
  { name: "HackAPrompt", url: "https://www.hackaprompt.com/", description: "AI red-teaming competition from Learn Prompting with ongoing challenge tracks and a free tutorial track.", difficulty: "Beginner to advanced", type: "AI security", cost: "Free", fullyFree: true },
  { name: "SEED Labs", url: "https://seedsecuritylabs.org/", description: "University lab sets covering buffer overflows, SQL injection, DNS, firewalls and PKI.", difficulty: "Beginner to advanced", type: "Guided labs", cost: "Free, download the VM", fullyFree: true },
  { name: "Splunk BOTS", url: "https://bots.splunk.com/", description: "Blue team dataset challenges: investigate real attack scenarios through Splunk queries. The v1–v3 datasets are also published on GitHub for your own Splunk instance.", difficulty: "Intermediate to advanced", type: "Blue team CTF", cost: "Free, Splunk account required", fullyFree: true },
];

const freeCount = platforms.filter((p) => p.fullyFree).length;

export default function LabsPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Labs and CTFs"
        title={
          <>
            Reading about it is not{" "}
            <span className="text-gradient">the same as doing it.</span>
          </>
        }
        description="Sandboxed environments where you can attack, defend and investigate without touching anything you do not own. Cost is stated plainly for each — free tiers are marked, and so are the limits."
        meta={[
          { value: String(platforms.length), label: "Platforms" },
          { value: String(freeCount), label: "Entirely free" },
        ]}
      />

      <Container>
        <div className="py-12 sm:py-16">
          <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border">
            {platforms.map((platform) => (
              <li key={platform.name}>
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-4 p-5 transition-colors duration-150 hover:bg-subtle/60 sm:flex-row sm:items-start sm:justify-between sm:gap-10 sm:p-6"
                >
                  <div className="min-w-0 sm:max-w-2xl">
                    <h2 className="flex items-start gap-1.5 text-[15px] font-semibold tracking-tight text-foreground">
                      <span className="link-underline decoration-transparent group-hover:decoration-current">
                        {platform.name}
                      </span>
                      <ArrowUpRight
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-faint-foreground transition-colors duration-150 group-hover:text-foreground"
                        aria-hidden="true"
                      />
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {platform.description}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <Badge tone="outline">{platform.type}</Badge>
                      {platform.fullyFree && <Badge>Free</Badge>}
                    </div>
                  </div>

                  <dl className="shrink-0 space-y-1.5 text-sm sm:w-64 sm:text-right">
                    <div>
                      <dt className="sr-only">Difficulty</dt>
                      <dd className="text-muted-foreground">{platform.difficulty}</dd>
                    </div>
                    <div>
                      <dt className="sr-only">Cost</dt>
                      <dd className="text-xs text-faint-foreground">{platform.cost}</dd>
                    </div>
                  </dl>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </SiteShell>
  );
}
