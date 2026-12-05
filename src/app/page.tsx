import { SiteShell } from "@/components/layout/SiteShell";
import { HeroSection } from "@/components/home/HeroSection";
import { YourProgress } from "@/components/home/YourProgress";
import { SubDomainGrid } from "@/components/home/SubDomainGrid";
import { GettingStarted } from "@/components/home/GettingStarted";
import subdomains from "../../data/subdomains.json";
import resources from "../../data/resources.json";

// Only ids are passed to the client, so the home page bundle stays small.
const tracks = subdomains.map((d) => ({
  slug: d.slug,
  name: d.name,
  resourceIds: resources.filter((r) => r.subDomain === d.slug).map((r) => r.id),
}));

export default function HomePage() {
  return (
    <SiteShell>
      <HeroSection />
      <YourProgress tracks={tracks} />
      <SubDomainGrid />
      <GettingStarted />
    </SiteShell>
  );
}
