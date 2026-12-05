# Security policy

CyberSec Roadmap is a static website: there is no server, no login, no database and no
analytics. Learning progress is stored in your own browser (`localStorage`) and is never
sent anywhere. Even so, a learning site can cause real harm if it links to something
dangerous, so reports are welcome.

## Supported versions

Only the live site and the latest commit on the default branch are supported.

## What to report

- **A dangerous or hijacked link.** For example, a listed site or GitHub repository now
  serves malware, phishing or a compromised download, or a domain has expired and been
  taken over. This is the most likely problem for a site like this one; please report it.
- **A tool or repository that has become malicious** (a supply-chain compromise, typosquat
  or ownership change).
- Cross-site scripting or HTML injection in the site itself.
- A vulnerable dependency that actually affects the published static site.
- Secrets or personal data committed to this repository by mistake.

For an ordinary broken or outdated link, open a normal issue, or use the
"Report a problem" flag on the resource card.

## Out of scope

- Vulnerabilities in third-party sites, courses or tools that we only link to. Please report
  those to their owners.
- Findings that need a server, such as server-side DoS advisories for Next.js. The site is
  exported as plain HTML and Next.js does not run in production.
- Missing security headers on a preview or local build.
- Automated scanner output without a demonstrated impact.

## How to report

Please **do not open a public issue** for anything in "What to report".

Use GitHub's private vulnerability reporting instead: on the repository page, open the
**Security** tab and choose **Report a vulnerability**. Include the affected page or
data entry (its `id`, for example `res-aisec-042` or `tool-120`), what you observed, and how to
reproduce it.

## What to expect

- An acknowledgement within 7 days.
- A dangerous link is removed or disabled as soon as it is confirmed, usually within 48 hours
  of acknowledgement, and the fix is released with the next deploy.
- With your permission, you will be credited in the release notes.

Please test only against your own copy of the site, and never run the offensive tools or
labs listed here against systems you are not authorised to test.
