import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { SubDomainGrid } from "@/components/home/SubDomainGrid";
import subdomains from "../../../data/subdomains.json";
import resources from "../../../data/resources.json";
import { pageMeta } from "@/lib/site";

const title = "Domains";
const description =
  "All 21 cybersecurity domains, each with a beginner-to-advanced learning path built from free resources.";

export const metadata: Metadata = {
  title,
  description,
  ...pageMeta("/domains/", title, description),
};

export default function DomainsPage() {
  return (
    <SiteShell>
      <PageHeader
        width="wide"
        eyebrow="Domains"
        title={
          <>
            Every domain,{" "}
            <span className="text-gradient">structured the same way.</span>
          </>
        }
        description="Twenty-one specialisms, each broken into beginner, intermediate and advanced stages with vetted free resources, matching certifications and the tools practitioners actually use."
        meta={[
          { value: String(subdomains.length), label: "Domains" },
          { value: String(resources.length), label: "Resources" },
          { value: "3", label: "Levels each" },
        ]}
      />
      <SubDomainGrid showHeading={false} />
    </SiteShell>
  );
}
