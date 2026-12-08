import { Lock } from "lucide-react";
import { notFound } from "next/navigation";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ProjectCaseStudy } from "@/components/sections/ProjectCaseStudy";
import { PageHeader } from "@/components/ui/PageHeader";
import { featuredProjects } from "@/data/projects";
import { createPageMetadata } from "@/lib/metadata";

// `dynamicParams` isn't available with Cache Components, so unknown slugs 404 via notFound().
export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

function findProject(slug: string) {
  const index = featuredProjects.findIndex((project) => project.slug === slug);
  if (index === -1) return null;
  const count = featuredProjects.length;
  return {
    project: featuredProjects[index],
    previous: featuredProjects[(index - 1 + count) % count],
    next: featuredProjects[(index + 1) % count],
  };
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const match = findProject(slug);
  if (!match) return {};
  return createPageMetadata({
    title: match.project.title,
    description: match.project.summary,
    path: `/projects/${match.project.slug}`,
  });
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const match = findProject(slug);
  if (!match) notFound();

  const { project, previous, next } = match;

  return (
    <main id="main">
      <PageHeader
        eyebrow={project.category}
        title={project.title}
        description={project.summary}
        breadcrumbs={[
          { label: "Projects", href: "/projects" },
          { label: project.title, href: `/projects/${project.slug}` },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 text-fg">
            {project.context}
          </span>
          {project.confidential && (
            <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-muted">
              <Lock className="size-4" aria-hidden="true" />
              Confidential — high-level overview
            </span>
          )}
        </div>
      </PageHeader>
      <ProjectCaseStudy project={project} previous={previous} next={next} />
      <CtaBanner />
    </main>
  );
}
