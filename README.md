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
