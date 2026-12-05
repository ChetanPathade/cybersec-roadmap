import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { CheatsheetLibrary } from "./CheatsheetLibrary";

export const metadata: Metadata = {
  title: "Cheat sheets",
  description:
    "Command references for the tools security work actually runs on \u2014 readable on screen, printable for the desk.",
};

export default function CheatsheetsPage() {
  return (
    <SiteShell>
      <PageHeader
        width="text"
        eyebrow="Cheat sheets"
        title={<>The commands, <span className="text-gradient">without the tab hunt.</span></>}
        description="Expand a sheet to read it parsed and grouped, copy the whole thing to your clipboard, or print it flat for the desk beside you."
      />
      <Container width="text">
        <CheatsheetLibrary />
      </Container>
    </SiteShell>
  );
}
