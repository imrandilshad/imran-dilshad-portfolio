import { CtaBanner } from "@/components/sections/CtaBanner";
import { Skills } from "@/components/sections/Skills";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatGrid } from "@/components/ui/StatGrid";
import { profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import { createPageMetadata } from "@/lib/metadata";

const allSkills = skillCategories.flatMap((category) => category.skills);
const stats = [
  { value: String(skillCategories.length), label: "Skill domains" },
  { value: String(allSkills.length), label: "Technologies & practices" },
  { value: String(allSkills.filter((skill) => skill.core).length), label: "Daily-driver tools" },
  { value: profile.yearsOfExperience, label: "Years in production" },
];

export const metadata = createPageMetadata({
  title: "Skills & Expertise",
  description:
    "Technical skills across frontend, state management, backend and APIs, databases, AI and LLM integration, testing, auth, mobile, and cloud/DevOps.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Expertise"
        title={"A modern stack,"}
        highlight={"grounded in production."}
        description="React, Next.js, and TypeScript at the core â€” backed by Node.js services, data platforms, AI integrations, testing, and the delivery tooling that gets features to users."
        breadcrumbs={[{ label: "Skills", href: "/skills" }]}
      >
        <StatGrid stats={stats} />
      </PageHeader>
      <TechMarquee />
      <Skills />
      <CtaBanner />
    </main>
  );
}
