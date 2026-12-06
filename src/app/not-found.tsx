import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <SiteShell>
      <Container>
        <div className="py-24 sm:py-32">
          <p className="font-mono text-sm text-primary">
            <span className="text-faint-foreground">└─$</span> curl -I this-page
          </p>
          <p className="mt-2 font-mono text-sm text-muted-foreground">HTTP/2 404</p>
          <h1 className="mt-8 text-display text-balance">This page could not be found.</h1>
          <p className="mt-4 max-w-prose text-pretty text-muted-foreground">
            The link may be old, or the page may have moved. Start from the learning paths, or
            search everything on the site.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/domains/">Browse the paths</ButtonLink>
            <ButtonLink href="/search/" variant="secondary">
              Search
            </ButtonLink>
          </div>
        </div>
      </Container>
    </SiteShell>
  );
}
