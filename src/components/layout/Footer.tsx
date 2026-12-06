import Link from "next/link";
import { Container } from "@/components/ui/Container";
import authorData from "../../../data/author.json";

const columns = [
  {
    heading: "Learn",
    links: [
      { label: "All domains", href: "/domains" },
      { label: "Certifications", href: "/certifications" },
      { label: "Tools", href: "/tools" },
      { label: "Labs and CTFs", href: "/labs" },
    ],
  },
  {
    heading: "Practice",
    links: [
      { label: "Challenges", href: "/challenges" },
      { label: "Cheat sheets", href: "/cheatsheets" },
      { label: "Find your path", href: "/quiz" },
      { label: "Search", href: "/search" },
    ],
  },
  {
    heading: "Career",
    links: [
      { label: "Career paths", href: "/careers" },
      { label: "Interview prep", href: "/interview" },
      { label: "YouTube channels", href: "/channels" },
      { label: "About", href: "/about" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px rule-gradient" />
      <Container width="wide">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:pr-8">
            <p className="text-[15px] font-semibold tracking-tight text-foreground">
              CyberSec<span className="text-muted-foreground">Roadmap</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A free, structured route through every cybersecurity domain. No
              paywalls, no sign-up, no gatekeeping.
            </p>
            <a
              href={`${authorData.githubUrl.replace(/\/$/, "")}/issues/new/choose`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
            >
              Suggest a resource or fix →
            </a>
          </div>

          {columns.map((column) => (
            <div key={column.heading}>
              <h2 className="eyebrow mb-4">{column.heading}</h2>
              <ul className="space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-border py-6 text-sm text-faint-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} CyberSec Roadmap. Free for everyone.</p>
          <p>
            Curated by{" "}
            <a
              href={authorData.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-muted-foreground hover:text-foreground"
            >
              {authorData.name}
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
