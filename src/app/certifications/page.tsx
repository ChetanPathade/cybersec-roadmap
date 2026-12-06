import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { CertificationsExplorer } from "./CertificationsExplorer";
import certifications from "../../../data/certifications.json";
import { pageMeta } from "@/lib/site";

const title = "Certifications";
const description =
  "Compare cybersecurity certifications by cost, exam format and difficulty, including the ones that cost nothing.";

export const metadata: Metadata = {
  title,
  description,
  ...pageMeta("/certifications/", title, description),
};

const freeCount = certifications.filter((c) => c.isFree).length;
const handsOnCount = certifications.filter((c) => c.examFormat === "hands-on").length;

export default function CertificationsPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Certifications"
        title={
          <>
            What a certification costs,{" "}
            <span className="text-gradient">and what it actually proves.</span>
          </>
        }
        description="Sort by price, format or difficulty. Hands-on exams put you in front of a live target; theory exams test recall. Both have their place — the difference is worth knowing before you pay."
        meta={[
          { value: String(certifications.length), label: "Compared" },
          { value: String(handsOnCount), label: "Hands-on" },
          { value: String(freeCount), label: "Free" },
        ]}
      />
      <Container>
        <CertificationsExplorer />
      </Container>
    </SiteShell>
  );
}
