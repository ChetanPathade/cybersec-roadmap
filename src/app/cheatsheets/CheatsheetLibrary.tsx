"use client";

import { useCallback, useState } from "react";
import { Check, ChevronDown, Copy, Printer, Search as SearchIcon } from "lucide-react";

interface CheatsheetData {
  title: string;
  subdomain: string;
  description: string;
  content: string;
}

type ParsedLine =
  | { type: "header"; text: string }
  | { type: "command"; text: string }
  | { type: "description"; text: string }
  | { type: "empty"; text: "" };

const cheatsheets: CheatsheetData[] = [
  {
    title: "Linux Commands for Security",
    subdomain: "general",
    description: "Essential Linux commands for security professionals including file analysis, process management, network diagnostics, and log inspection.",
    content: `FILE ANALYSIS
─────────────────────────────────────────────
file <target>              Identify file type
strings <file>             Extract printable strings from binary
strings -n 10 <file>       Strings with minimum length of 10
xxd <file> | head -50      Hex dump (first 50 lines)
hexdump -C <file>          Canonical hex + ASCII display
md5sum <file>              MD5 hash of file
sha256sum <file>           SHA-256 hash of file
stat <file>                File metadata (timestamps, inode)

PROCESS MANAGEMENT
─────────────────────────────────────────────
ps aux                     All running processes
ps aux --forest            Process tree view
top -c                     Real-time processes with full command
htop                       Interactive process viewer
lsof -i                    List open network connections
lsof -p <pid>              Files opened by specific process
lsof -u <user>             Files opened by user
strace -p <pid>            Trace system calls of running process
strace -f -e trace=%network <cmd>  Trace network calls of a command
kill -9 <pid>              Force kill a process

NETWORK DIAGNOSTICS
─────────────────────────────────────────────
netstat -tulnp             Listening ports with PIDs (legacy net-tools)
ss -tulnp                  Socket statistics (faster than netstat)
ss -s                      Socket summary statistics
tcpdump -i eth0            Capture packets on interface
tcpdump -i any port 443    Capture HTTPS traffic
tcpdump -w capture.pcap    Write capture to file
nmap -sV <target>          Service version detection
ip a                       Show network interfaces
ip route                   Show routing table
dig <domain>               DNS lookup
curl -I <url>              HTTP headers only

LOG INSPECTION
─────────────────────────────────────────────
journalctl -xe             Recent systemd logs with explanations
journalctl -u <service>    Logs for specific service
journalctl --since "1h ago"  Logs from last hour
tail -f /var/log/syslog    Follow log in real time
tail -f /var/log/auth.log  Monitor auth events (journald-only systems: journalctl -f)
grep -r "Failed" /var/log/ Search logs recursively
grep -i "error" <file> | awk '{print \$1, \$2, \$3}'  Extract timestamps
awk '/CRON/' /var/log/syslog  Filter cron entries
zcat /var/log/*.gz | grep <pattern>  Search compressed logs

PERMISSIONS AND OWNERSHIP
─────────────────────────────────────────────
chmod 700 <file>           Owner: rwx, Group: ---, Others: ---
chmod 644 <file>           Owner: rw-, Group: r--, Others: r--
chmod u+s <file>           Set SUID bit
chown user:group <file>    Change owner and group
find / -perm -4000         Find SUID files
find / -perm -2000         Find SGID files
find / -xdev -type f -perm -0002  Find world-writable files
find / -nouser             Find files with no owner
find / -newer /tmp/ref     Find files modified after reference

SECURITY ONE-LINERS
─────────────────────────────────────────────
find / -perm -4000 -type f 2>/dev/null
    List all SUID binaries on system

last -F | head -20
    Show recent logins (lastlog is removed on newer distros; use lastlog2)

awk -F: '(\$3 == 0) {print \$1}' /etc/passwd
    Find all UID 0 (root-equivalent) accounts

grep -r "password" /etc/ 2>/dev/null
    Search for password strings in config files

ss -tulnp | awk '{print \$5}' | sort -u
    List unique listening addresses

find /tmp -type f -executable
    Find executable files in /tmp

diff <(ss -tulnp) <(sleep 60 && ss -tulnp)
    Compare network state over 60 seconds`,
  },
  {
    title: "Wireshark and tshark Filters",
    subdomain: "network-security",
    description: "Display filters for Wireshark 3.x and later (ssl.* was renamed tls.*), plus tshark one-liners for triaging captures from the command line.",
    content: `DISPLAY FILTERS
─────────────────────────────────────────────
ip.addr == 10.0.0.5        Traffic to or from a host
ip.src == 10.0.0.0/24      Source in a subnet
tcp.port == 443            TCP port in either direction
tcp.flags.syn == 1 && tcp.flags.ack == 0  SYNs only (scan detection)
dns.qry.name contains "example"  DNS queries matching a name
http.request.method == "POST"  HTTP POST requests
http.response.code >= 400  HTTP errors
tls.handshake.extensions_server_name  TLS SNI present (was ssl.*)
tcp.analysis.retransmission  Retransmitted segments
!(arp or dns or icmp)      Hide common noise
frame contains "password"  Raw byte search in frames

TSHARK
─────────────────────────────────────────────
tshark -D                  List capture interfaces
tshark -i eth0 -f "port 53" -w dns.pcap  Capture with a BPF capture filter
tshark -r cap.pcap -Y "http.request"  Read file with a display filter
tshark -r cap.pcap -T fields -e ip.src -e dns.qry.name -Y dns
    Print selected fields only
tshark -r cap.pcap -q -z conv,tcp  TCP conversation statistics
tshark -r cap.pcap -q -z io,phs  Protocol hierarchy
tshark -r cap.pcap --export-objects http,./out
    Extract files carried over HTTP`,
  },
  {
    title: "Volatility 3 Memory Forensics",
    subdomain: "digital-forensics",
    description: "Volatility 3 plugin syntax (no --profile; symbols are resolved automatically). Uses current plugin names such as windows.malware.malfind.",
    content: `BASICS
─────────────────────────────────────────────
vol -f mem.raw windows.info  OS build and kernel details
vol -f mem.raw -r csv windows.pslist > ps.csv  Render output as CSV
vol -f mem.raw -o ./out <plugin>  Write dumped files to a directory
vol -h                     List available plugins

WINDOWS PROCESSES
─────────────────────────────────────────────
vol -f mem.raw windows.pslist  Active process list
vol -f mem.raw windows.pstree  Parent and child relationships
vol -f mem.raw windows.cmdline  Command line per process
vol -f mem.raw windows.dlllist --pid 1234  DLLs loaded by a process
vol -f mem.raw windows.malware.malfind  Injected or suspicious memory regions
vol -f mem.raw windows.svcscan  Installed services

WINDOWS NETWORK, FILES, REGISTRY
─────────────────────────────────────────────
vol -f mem.raw windows.netscan  Network connections and sockets
vol -f mem.raw windows.filescan  File objects in memory
vol -f mem.raw -o ./out windows.dumpfiles --pid 1234  Dump files for a process
vol -f mem.raw windows.registry.hivelist  Loaded registry hives

LINUX
─────────────────────────────────────────────
vol -f mem.lime linux.pslist  Process list
vol -f mem.lime linux.pstree  Process tree
vol -f mem.lime linux.bash  Bash history from memory
vol -f mem.lime linux.malware.malfind  Suspicious memory regions`,
  },
  {
    title: "Cloud and Kubernetes Security Checks",
    subdomain: "cloud-security",
    description: "Read-only posture checks for AWS and Kubernetes you can run against environments you own or are authorised to assess.",
    content: `AWS IDENTITY
─────────────────────────────────────────────
aws sts get-caller-identity  Which principal am I?
aws iam list-users         IAM users in the account
aws iam list-attached-user-policies --user-name <user>  Managed policies on a user
aws iam generate-credential-report  Build the credential report
aws iam get-credential-report --query Content --output text | base64 -d
    Download it (MFA status, key age, last use)

AWS EXPOSURE AND LOGGING
─────────────────────────────────────────────
aws s3api get-public-access-block --bucket <bucket>  Bucket public access settings
aws ec2 describe-security-groups --filters Name=ip-permission.cidr,Values=0.0.0.0/0
    Security groups open to the internet
aws cloudtrail describe-trails  Is CloudTrail configured?
aws guardduty list-detectors  Is GuardDuty enabled in this region?

KUBERNETES
─────────────────────────────────────────────
kubectl auth can-i --list  What can the current identity do?
kubectl auth can-i create pods --as system:serviceaccount:<ns>:<sa>
    Check a service account's permissions
kubectl get clusterrolebindings -o wide  Who holds cluster-wide roles
kubectl get pods -A        Pods in every namespace
kubectl get networkpolicies -A  Namespaces with network policies

IMAGE AND CONFIG SCANNING
─────────────────────────────────────────────
trivy image <image:tag>    Vulnerabilities in a container image
trivy config .             Misconfigurations in IaC files`,
  },
  {
    title: "LLM Vulnerability Scanning",
    subdomain: "ai-security",
    description: "Scanning your own models and LLM apps with garak and promptfoo. Current garak syntax uses --target_type, --target_name and --spec.",
    content: `GARAK
─────────────────────────────────────────────
python -m pip install -U garak  Install or upgrade
garak --list_probes        List probes (inactive ones are marked)
garak --list_detectors     List detectors
garak --target_type test.Blank --spec probes.test.Blank
    Dry run without a real model
garak --target_type huggingface --target_name gpt2 --spec probes.encoding
    Encoding-based prompt injection against a local model
garak --target_type ollama --target_name llama3.2 --spec probes.promptinject
    Scan a model served by Ollama
garak --target_type openai --target_name <model> --spec tag:owasp:llm01
    Run probes tagged OWASP LLM01 (key in OPENAI_API_KEY)

PROMPTFOO
─────────────────────────────────────────────
npx promptfoo@latest init  Create a config in the current directory
npx promptfoo@latest eval  Run the evaluation
npx promptfoo@latest view  Open results in the browser
npx promptfoo@latest redteam init  Set up a red team config
npx promptfoo@latest redteam run  Generate and run adversarial tests
npx promptfoo@latest redteam report  View the red team report`,
  },
];

function parseContent(content: string): ParsedLine[] {
  const lines = content.split("\n");
  const parsed: ParsedLine[] = [];

  for (const line of lines) {
    const trimmed = line.trim();

    // Skip separator lines (═ or ─ only)
    if (/^[═─]+$/.test(trimmed) && trimmed.length > 4) {
      continue;
    }

    // Section header: ALL CAPS lines (with allowed punctuation/digits)
    if (/^[A-Z][A-Z0-9 /():\-.,&#+_*]+$/.test(trimmed) && trimmed.length > 3) {
      parsed.push({ type: "header", text: trimmed });
      continue;
    }

    // Empty line
    if (trimmed === "") {
      parsed.push({ type: "empty", text: "" });
      continue;
    }

    // Indented line = description / helper text
    if (line.startsWith("    ") || line.startsWith("\t")) {
      parsed.push({ type: "description", text: trimmed });
      continue;
    }

    // Check if line has command + description separated by 2+ spaces
    const splitMatch = trimmed.match(/^(.+?)\s{2,}(.+)$/);
    if (splitMatch) {
      parsed.push({ type: "command", text: splitMatch[1] });
      parsed.push({ type: "description", text: splitMatch[2] });
      continue;
    }

    // Everything else = command / content line
    parsed.push({ type: "command", text: line });
  }

  return parsed;
}

function CheatsheetContent({ content }: { content: string }) {
  const lines = parseContent(content);

  return (
    <div className="space-y-1">
      {lines.map((line, index) => {
        if (line.type === "header") {
          return (
            <h4
              key={index}
              className="mb-2 mt-6 border-b border-border pb-1.5 text-xs font-medium uppercase tracking-[0.14em] text-faint-foreground first:mt-0"
            >
              {line.text}
            </h4>
          );
        }

        if (line.type === "command") {
          return (
            <p
              key={index}
              className="rounded bg-subtle px-3 py-1.5 font-mono text-xs leading-relaxed text-foreground"
            >
              {line.text}
            </p>
          );
        }

        if (line.type === "description") {
          return (
            <p key={index} className="px-3 pb-1 text-xs leading-relaxed text-muted-foreground">
              {line.text}
            </p>
          );
        }

        return <div key={index} className="h-2" />;
      })}
    </div>
  );
}

function ToolbarButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-3 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:border-border-strong hover:text-foreground"
    >
      {children}
    </button>
  );
}

function CheatsheetCard({ sheet }: { sheet: CheatsheetData }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(sheet.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API is unavailable over plain HTTP and in some browsers.
      const area = document.createElement("textarea");
      area.value = sheet.content;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [sheet.content]);

  const print = useCallback(() => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    // Sheets contain placeholders such as <file> and <pid>. Escape them, or the browser parses
    // them as tags and silently drops them from the printout.
    const escape = (text: string) =>
      text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    printWindow.document.write(
      `<!DOCTYPE html><html><head><title>${escape(sheet.title)}</title><style>body{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;padding:24px;line-height:1.55;color:#111}h1{font-size:16px;margin:0 0 4px;font-family:-apple-system,BlinkMacSystemFont,sans-serif;letter-spacing:-0.02em}p{font-size:11px;margin:0 0 18px;font-family:-apple-system,BlinkMacSystemFont,sans-serif;color:#555}pre{white-space:pre-wrap;word-wrap:break-word;margin:0}@media print{body{padding:12px}}</style></head><body><h1>${escape(sheet.title)}</h1><p>${escape(sheet.description)}</p><pre>${escape(sheet.content)}</pre></body></html>`
    );
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  }, [sheet]);

  return (
    <div className="surface overflow-hidden">
      <button
        type="button"
        onClick={() => setIsExpanded((open) => !open)}
        aria-expanded={isExpanded}
        className="flex w-full items-start justify-between gap-4 p-5 text-left transition-colors duration-150 hover:bg-subtle/50"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
              {sheet.title}
            </h3>
            <span className="rounded-md bg-subtle px-2 py-0.5 text-xs capitalize text-muted-foreground">
              {sheet.subdomain.replace(/-/g, " ")}
            </span>
          </div>
          <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-muted-foreground">
            {sheet.description}
          </p>
        </div>

        <ChevronDown
          className={`mt-1 h-4 w-4 shrink-0 text-faint-foreground transition-transform duration-200 ${
            isExpanded ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {isExpanded && (
        <div className="border-t border-border">
          <div className="flex items-center justify-end gap-2 border-b border-border bg-subtle/40 px-5 py-2.5">
            <ToolbarButton onClick={copy}>
              {copied ? (
                <>
                  <Check className="h-3 w-3" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  Copy all
                </>
              )}
            </ToolbarButton>
            <ToolbarButton onClick={print}>
              <Printer className="h-3 w-3" aria-hidden="true" />
              Print
            </ToolbarButton>
          </div>

          <div className="max-h-[600px] overflow-y-auto p-5">
            <CheatsheetContent content={sheet.content} />
          </div>
        </div>
      )}
    </div>
  );
}

export function CheatsheetLibrary() {
  const [query, setQuery] = useState("");

  const term = query.trim().toLowerCase();
  const visible = term
    ? cheatsheets.filter((sheet) =>
        [sheet.title, sheet.subdomain, sheet.description]
          .join(" ")
          .toLowerCase()
          .includes(term)
      )
    : cheatsheets;

  return (
    <div className="py-12 sm:py-16">
      <div className="relative">
        <SearchIcon
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-faint-foreground"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter cheat sheets…"
          aria-label="Filter cheat sheets"
          className="h-12 w-full rounded-xl border border-border bg-surface pl-11 pr-4 text-[15px] text-foreground shadow-e1 transition-colors duration-150 placeholder:text-faint-foreground hover:border-border-strong focus:border-primary"
        />
      </div>

      <p className="tabular mt-6 text-sm text-faint-foreground" aria-live="polite">
        {visible.length} of {cheatsheets.length} sheets
      </p>

      <div className="mt-4 space-y-4">
        {visible.map((sheet) => (
          <CheatsheetCard key={sheet.title} sheet={sheet} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-4 rounded-lg border border-dashed border-border px-5 py-12 text-center text-sm text-muted-foreground">
          Nothing matches that filter.
        </p>
      )}
    </div>
  );
}
