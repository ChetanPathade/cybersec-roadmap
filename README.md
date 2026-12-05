# CyberSec Roadmap

A comprehensive, free cybersecurity learning roadmap website covering all sub-domains from beginner to advanced. Built to help anyone learn cybersecurity regardless of their current skill level.

## Features

- 20+ cybersecurity domains with structured learning paths
- Free resources only (YouTube, blogs, documentation, labs)
- Certification comparison with costs and exam format labels
- Hands-on labs and CTF platform directory
- Career path progression guides
- Interactive "Find Your Path" quiz
- YouTube channel recommendations by domain
- Security tools matrix
- Interview preparation resources
- Dark mode with OS preference detection
- Fully responsive (mobile, tablet, desktop)
- Static site -- no backend, no authentication required
- Open source and community-driven

## Tech Stack

- Next.js 14 (Static Export)
- TypeScript
- Tailwind CSS (dark mode)
- Lucide React (icons)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npx serve out
```

`npm run build` also runs `scripts/add-csp.mjs`, which adds a per-page Content-Security-Policy
to every exported page. Always deploy the output of `npm run build`, never a bare `next build`.

## Deploy (free, on Cloudflare Pages)

The site is plain static files, so it can be hosted for free with no bandwidth limit.

1. Push this repository to GitHub.
2. In the Cloudflare dashboard, open **Workers & Pages → Create → Pages → Connect to Git** and
   pick the repository.
3. Use these build settings:
   - Framework preset: **None**
   - Build command: `npm run build`
   - Build output directory: `out`
   - The Node.js version is read from `.nvmrc`.
4. Deploy. The site is served at `https://<project-name>.pages.dev` with HTTPS. A custom domain
   is optional and is the only part that costs money.

Security headers come from `public/_headers`, which Cloudflare applies automatically.

### After the first push

- In the repository's **Settings → Code security**, turn on **Private vulnerability reporting**,
  **Dependabot alerts** and **Secret scanning**. All three are free for public repositories.
- In **Settings → Branches**, protect `main` and require the **CI** checks to pass before merging.

## Project Structure

```
cybersec-roadmap/
  src/
    app/           Pages (Next.js App Router)
    components/    React components
    hooks/         Custom React hooks
    lib/           Utilities and helpers
    types/         TypeScript interfaces
  data/            JSON data files (resources, certs, channels, tools)
  public/          Static assets (images, PDFs)
```

## Contributing

Contributions are welcome. To add a resource:

1. Fork the repository
2. Edit the relevant JSON file in `/data`
3. Submit a pull request

All resources must be free to access. See CONTRIBUTING.md for detailed guidelines.

## License

MIT
