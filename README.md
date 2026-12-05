<div align="center">

<img src=".github/assets/banner.svg" alt="CyberSec Roadmap: free, structured learning paths across every security domain. 21 domains, 554 free resources, 220 tools, 81 certifications, 0 trackers." width="100%">

**A free, structured path through every cybersecurity domain, from your first Linux command to AI red teaming.**

### [Open the live site →](https://cybersec-roadmap-1sx.pages.dev)

[![CI](https://github.com/ChetanPathade/cybersec-roadmap/actions/workflows/ci.yml/badge.svg)](https://github.com/ChetanPathade/cybersec-roadmap/actions/workflows/ci.yml)
[![Link check](https://github.com/ChetanPathade/cybersec-roadmap/actions/workflows/link-check.yml/badge.svg)](https://github.com/ChetanPathade/cybersec-roadmap/actions/workflows/link-check.yml)
[![Secrets: gitleaks](https://img.shields.io/badge/secrets-gitleaks%20clean-2ea043?logo=git&logoColor=white)](.github/workflows/ci.yml)
[![CSP: hash-based](https://img.shields.io/badge/CSP-hash--based%2C%20no%20unsafe--inline-2ea043)](scripts/add-csp.mjs)
[![Tracking: none](https://img.shields.io/badge/tracking-none-2ea043)](#privacy)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

</div>

```text
┌──(learner㉿cybersec-roadmap)-[~]
└─$ ./roadmap --from beginner --to advanced
[+] 21 domains loaded
[+] 554 free resources indexed        (videos, courses, labs, docs, articles)
[+] 220 tools & repos mapped          (archived / unmaintained repos flagged)
[+] 81 certifications priced          (8 completely free)
[+] 107 YouTube channels verified
[*] paywalls: 0   sign-ups: 0   trackers: 0
```

---

## Why this exists

Cybersecurity has no shortage of learning material. What it lacks is **order**: which resource
comes first, which is worth your evening, and which one quietly wants your card details on page
three. CyberSec Roadmap puts every domain into the same shape, **Beginner → Intermediate →
Advanced**, with a short "Start here" path for each level, and only links to resources that are
genuinely free.

## What's inside

| | |
|---|---|
| **21 learning tracks** | Each split into 3 levels, with a curated "Start here" path (63 in total) |
| **554 free resources** | Videos, courses, hands-on labs, documentation and articles, filterable by type and topic |
| **AI / GenAI Security** | The deepest track: 110 resources and 65 tools covering prompt injection, LLM red teaming, guardrails, MCP and agent security |
| **220 tools & repos** | Grouped by purpose; abandoned or archived projects carry a warning badge |
| **81 certifications** | Compared by price, format (hands-on vs theory) and difficulty |
| **31 practice labs** | CTF platforms and vulnerable-by-design environments |
| **30-day challenge** | One practical task a day, done only in your own lab |
| **Careers & interviews** | Role ladders with salary benchmarks and interview prep by role |
| **Find-your-path quiz** | Recommends a track based on what you enjoy |
| **Progress tracking** | Mark resources done, keep a streak, and pick up where you left off |

### Tracks

| Offensive | Defensive | Engineering & Governance |
|---|---|---|
| Penetration Testing | Security Operations (SOC) | Application Security |
| Web Application Security | Incident Response | DevSecOps |
| Red Teaming | Digital Forensics | Cloud Security |
| Mobile Security | Malware Analysis | Identity & Access Management |
| IoT Security | Threat Intelligence | Cryptography |
| Reverse Engineering | Blue Teaming | Governance, Risk & Compliance |
| Purple Teaming | Network Security | **AI / GenAI Security** |

---

## Security posture

This is a learning site for security people, so it is held to the same standard it teaches.

### Threat model

| Threat | Why it matters here | Mitigation |
|---|---|---|
| **Hijacked or malicious links** | A learning site is only as safe as what it links to; expired domains get re-registered | Official sources only · weekly automated link check · YouTube videos verified through oEmbed · [private reporting](SECURITY.md) with a 48-hour removal target |
| **Script injection (XSS)** | Content comes from 500+ community-editable entries | No `dangerouslySetInnerHTML` · per-page **hash-based CSP** with no `unsafe-inline` for scripts |
| **Clickjacking** | Site could be framed by a phishing page | `frame-ancestors 'none'` and `X-Frame-Options: DENY` |
| **Supply-chain compromise** | npm packages and CI actions run with access to the repo | Actions pinned to full commit SHAs · `npm ci --ignore-scripts` · Dependabot · read-only CI token |
| **Leaked secrets** | One committed key is enough | gitleaks scans the **full history** on every push (binary checksum-verified) · GitHub secret scanning with push protection |
| **Tampered history** | Force-push or deletion of `main` | Branch ruleset: no force-push, no deletion, PR + passing checks required |

### Controls

| Layer | Control |
|---|---|
| **Architecture** | Fully static export: no server, database, login or API, so there is nothing to breach server-side |
| **Content-Security-Policy** | Generated per page at build time by [`scripts/add-csp.mjs`](scripts/add-csp.mjs): `script-src 'self'` plus the SHA-256 of each inline script, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'` |
| **HTTP headers** | [`public/_headers`](public/_headers): HSTS, `nosniff`, strict Referrer-Policy, Permissions-Policy (camera, mic, geolocation, payment all off), COOP |
| **External links** | `rel="noopener noreferrer"` on every link that opens a new tab |
| **CI gates** | Lint · type-check · build · CSP present on every page · dependency audit · secret scan |
| **Disclosure** | [SECURITY.md](SECURITY.md) with GitHub private vulnerability reporting |

<a id="privacy"></a>

### Privacy

No analytics, no cookies, no third-party scripts, no fonts or images loaded from other domains.
Learning progress is stored in your browser's `localStorage` and never leaves your device.

> **Known and accepted:** the open Dependabot advisories against Next.js 14 affect its *server*
> runtime, which never runs here because the site ships as plain HTML. The major-version upgrade
> is tracked and will land with tests.

---

## Architecture

```mermaid
flowchart LR
    A["data/*.json<br/>resources · tools · certs · paths"] --> B["next build<br/>static export"]
    B --> C["add-csp.mjs<br/>hash inline scripts → CSP meta"]
    C --> D["out/<br/>plain HTML + _headers"]
    D --> E["Cloudflare Pages<br/>global CDN, HTTPS"]
    F["GitHub Actions<br/>lint · build · CSP · audit · gitleaks"] -. gates .-> B
    G["Weekly link check"] -. verifies .-> A
```

**Stack:** Next.js 14 (App Router, static export) · TypeScript · Tailwind CSS · lucide-react.
Tracks, resources, tools, certifications and channels are all generated from the JSON in [`data/`](data), so adding a resource never requires touching UI code.

## Run it locally

```bash
git clone https://github.com/ChetanPathade/cybersec-roadmap.git
cd cybersec-roadmap
npm ci                 # exact, locked dependencies
npm run dev            # http://localhost:3000

npm run build          # static export to out/ (+ per-page CSP)
npx serve out          # preview the production build
npm run check-links    # verify every external link (exit 1 if any are broken)
```

Requires Node.js 22 (see [`.nvmrc`](.nvmrc)).

## Deploy for free

The output is plain static files. On **Cloudflare Pages** (free, unlimited bandwidth):
connect this repository, set the build command to `npm run build` and the output directory to
`out`, and deploy. Security headers from `public/_headers` are applied automatically.

## Project layout

```text
cybersec-roadmap/
├── data/                  # all content: resources, tools, channels, certifications, paths
├── src/
│   ├── app/               # pages (Next.js App Router)
│   ├── components/        # UI, domain catalogue, hero effects
│   ├── hooks/             # local progress, streaks, storage sync
│   └── lib/               # catalogue grouping, styles, helpers
├── scripts/
│   ├── add-csp.mjs        # post-build CSP generator
│   └── check-links.mjs    # dependency-free link checker
├── public/_headers        # HTTP security headers
└── .github/               # CI, weekly link check, Dependabot
```

## Contributing

Found a great free resource, or a link that has rotted? Contributions are welcome.
Most changes are a few lines of JSON in [`data/`](data). Read [CONTRIBUTING.md](CONTRIBUTING.md) for the
rules: **free, verified by you, official source, legal practice only**.

Found something dangerous, such as a hijacked link or a compromised repository? Please **don't open a public
issue**. Report it privately as described in [SECURITY.md](SECURITY.md).

> **Ethics:** every offensive technique referenced here is for systems you own or are explicitly
> authorised to test. Practise on labs and CTFs, never on real targets.

## Author

Built and maintained by **Chetan Pathade**, Security Engineer.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-chetan--pathade-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/chetan-pathade/)
[![Instagram](https://img.shields.io/badge/Instagram-@__chetanpathade-E4405F?logo=instagram&logoColor=white)](https://www.instagram.com/_chetanpathade)

<sub>A personal project, built in my own time. It is not affiliated with or endorsed by my employer.</sub>

## License

[MIT](LICENSE). Free to use, fork and learn from.
