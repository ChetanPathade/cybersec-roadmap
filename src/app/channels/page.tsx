import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { ChannelsExplorer } from "./ChannelsExplorer";
import channels from "../../../data/channels.json";
import { pageMeta } from "@/lib/site";

const title = "YouTube channels";
const description =
  "Cybersecurity YouTube channels worth your time, organised by the domain each one covers best.";

export const metadata: Metadata = {
  title,
  description,
  ...pageMeta("/channels/", title, description),
};

const domainsCovered = new Set(channels.map((c) => c.subDomain)).size;

export default function ChannelsPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Channels"
        title={
          <>
            People worth learning from,{" "}
            <span className="text-gradient">in public.</span>
          </>
        }
        description="Every channel here publishes free material and keeps publishing it. Grouped by the domain each covers best, so you can follow one path rather than a feed."
        meta={[
          { value: String(channels.length), label: "Channels" },
          { value: String(domainsCovered), label: "Domains covered" },
        ]}
      />
      <Container>
        <ChannelsExplorer />
      </Container>
    </SiteShell>
  );
}
