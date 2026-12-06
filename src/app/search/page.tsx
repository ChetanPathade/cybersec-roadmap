import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { SearchExplorer } from "./SearchExplorer";
import { pageMeta } from "@/lib/site";

const title = "Search";
const description =
  "Search every domain, resource, certification, tool and channel on CyberSec Roadmap.";

export const metadata: Metadata = {
  title,
  description,
  ...pageMeta("/search/", title, description),
};

export default function SearchPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Search"
        title={<>Find it <span className="text-gradient">across everything.</span></>}
        description="One index over domains, resources, certifications, tools and channels. Fuzzy matching, so near-misses and partial names still land."
      />
      <Container>
        <SearchExplorer />
      </Container>
    </SiteShell>
  );
}
