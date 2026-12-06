import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { QuizFlow } from "./QuizFlow";
import { pageMeta } from "@/lib/site";

const title = "Find your path";
const description =
  "Twelve questions that narrow twenty-one cybersecurity domains down to the few that fit how you like to work.";

export const metadata: Metadata = {
  title,
  description,
  ...pageMeta("/quiz/", title, description),
};

export default function QuizPage() {
  return (
    <SiteShell>
      <PageHeader
        width="text"
        eyebrow="Find your path"
        title={<>Twelve questions. <span className="text-gradient">Three suggestions.</span></>}
        description="There is no wrong answer and nothing is stored — the questionnaire runs entirely in your browser. Answer honestly rather than aspirationally; you can always read a path that came second."
      />
      <Container width="text">
        <QuizFlow />
      </Container>
    </SiteShell>
  );
}
