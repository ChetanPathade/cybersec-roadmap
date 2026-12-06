# Contributing

Thanks for helping people learn security for free. Most contributions are data changes:
adding a resource, fixing a link, or correcting a description. You do not need to touch
any React code for those.

## Ground rules for resources

1. **Free to learn from.** It must be free, or have a meaningful free tier. Paid
   certifications are the only exception and live in `data/certifications.json`.
2. **Verified by you.** Open the link, check that it is what the title says, and that it is
   still maintained. Do not add links you have not opened yourself, including suggestions
   from AI tools, which often produce plausible but fake URLs and YouTube handles.
3. **Safe.** Use official sources: the project's own site or its GitHub organisation, never
   a mirror or a re-upload. No cracked software, no leaked courses, no link shorteners.
4. **Legal practice only.** Offensive resources must teach on labs, CTFs or the learner's
   own systems. Nothing that targets real third parties.
5. **No duplicates.** Search the data files for the URL and the title before adding.

## Where the data lives

| File | What it holds |
| --- | --- |
| `data/resources.json` | Videos, articles, courses, labs and docs for each track |
| `data/tools.json` | Tools and GitHub repositories |
| `data/channels.json` | YouTube channels |
| `data/certifications.json` | Certifications and their prices |
| `data/learningPaths.json` | The "Start here" steps for each track and level |
| `data/cheatsheets.json` | Command cheat sheets. Each records the tool version it was checked against, a `lastChecked` date and links to the official docs |
| `data/interview.json` | Interview prep per role: format, topics, sample technical/scenario/behavioural questions, hands-on tasks, tips and common mistakes. The `title` must match a career track name for the Careers page to link to it |
| `data/subdomains.json` | The tracks themselves |

Field types are defined in `src/types/index.ts`, and the build fails on a type mismatch.

### Adding a resource

```json
{
  "id": "res-netsec-025",
  "title": "Short, accurate title",
  "url": "https://official-source.example/page",
  "type": "video",
  "platform": "YouTube",
  "subDomain": "network-security",
  "skillLevel": "beginner",
  "description": "One or two sentences on what the learner gets out of it.",
  "estimatedMinutes": 45,
  "tags": ["networking", "fundamentals"],
  "dateAdded": "2026-12-05",
  "lastVerified": "2026-12-05",
  "isFlagged": false,
  "topic": "Courses & videos"
}
```

- `id`: use the track's existing prefix and the next free number.
- `type`: one of `video`, `article`, `course`, `lab` or `documentation`.
- `skillLevel`: one of `beginner`, `intermediate` or `advanced`.
- `subDomain`: must match a `slug` in `data/subdomains.json`.
- `topic`: optional. For AI security, use one of the topics in `src/lib/catalog.ts`.
- Dates use the `YYYY-MM-DD` format.

### Adding a tool or repository

Follow the shape of the existing entries in `data/tools.json`. If the repository is
archived, set `"status": "archived"`. If it has had no commits for about 18 months, set
`"status": "unmaintained"`. Those values show a warning badge on the site.

## Before you open a pull request

```bash
npm ci
npm test              # data integrity: ids, track slugs, URLs, cheat sheet format
npm run lint
npx tsc --noEmit
npm run build
npm run check-links   # checks every external link; exit code 1 means a link is broken
```

Links reported as "needs a manual look" come from sites that block automated checks.
Open them in a browser to confirm they work.

In the pull request description, list what you added or changed and confirm that you opened
every new link yourself.

## Code changes

- Keep the site static: no server code, no tracking, no third-party scripts.
- Anything saved in the browser stays in `localStorage` and is never sent anywhere.
- Open external links with `target="_blank" rel="noopener noreferrer"`.
- Do not add `dangerouslySetInnerHTML`.
- Keep new dependencies to a minimum. Each one is a supply-chain risk.

## Security issues

Do not report security problems in public issues. See [SECURITY.md](SECURITY.md).

## Licence

By contributing, you agree that your contribution is licensed under the
[MIT License](LICENSE).
