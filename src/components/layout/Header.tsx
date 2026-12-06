"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { Container } from "@/components/ui/Container";

const navItems = [
  { label: "Domains", href: "/domains" },
  { label: "Certifications", href: "/certifications" },
  { label: "Tools", href: "/tools" },
  { label: "Labs", href: "/labs" },
  { label: "Careers", href: "/careers" },
  { label: "Cheat sheets", href: "/cheatsheets" },
];

const secondaryItems = [
  { label: "Channels", href: "/channels" },
  { label: "Challenges", href: "/challenges" },
  { label: "Interview prep", href: "/interview" },
  { label: "Find your path", href: "/quiz" },
  { label: "About", href: "/about" },
];

export function Header() {
  const pathname = usePathname();
  // The menu remembers the page it was opened on, so navigating away closes it without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const isMenuOpen = openOn === pathname;
  const setIsMenuOpen = (open: boolean) => setOpenOn(open ? pathname : null);

  // Escape also dismisses it.

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenOn(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <Container width="wide">
        <div className="flex h-16 items-center justify-between gap-6">
          <Link
            href="/"
            className="shrink-0 text-[15px] font-semibold tracking-tight text-foreground"
          >
            CyberSec<span className="text-muted-foreground">Roadmap</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`rounded-md px-3 py-1.5 text-sm transition-colors duration-150 ${
                  isActive(item.href)
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <Link
              href="/search"
              aria-label="Search resources"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-subtle hover:text-foreground"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/quiz"
              className="ml-1 hidden h-9 items-center rounded-md border border-border-strong px-3 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-subtle sm:inline-flex"
            >
              Find your path
            </Link>

            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-subtle hover:text-foreground lg:hidden"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div id="mobile-nav" className="border-t border-border py-4 lg:hidden">
            <nav aria-label="Mobile" className="grid gap-0.5 sm:grid-cols-2">
              {[...navItems, ...secondaryItems].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`rounded-md px-3 py-2 text-sm transition-colors duration-150 ${
                    isActive(item.href)
                      ? "bg-subtle text-foreground"
                      : "text-muted-foreground hover:bg-subtle hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </Container>
    </header>
  );
}
