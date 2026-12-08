import { CtaBanner } from "@/components/sections/CtaBanner";
import { Projects } from "@/components/sections/Projects";
import { PageHeader } from "@/components/ui/PageHeader";
import { featuredProjects } from "@/data/projects";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Projects",
  description: `Case studies of ${featuredProjects.length} enterprise retail platforms — conversational analytics, configuration portals, dashboards, and alerting — plus client, automation, and mobile work.`,
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Work"
        title={"Case studies &"}
        highlight={"engineering work."}
        description="Enterprise retail platforms I build and maintain, plus client products, automation tooling, and mobile work from earlier roles."
        breadcrumbs={[{ label: "Projects", href: "/projects" }]}
      />
      <Projects />
      <CtaBanner />
    </main>
  );
}
