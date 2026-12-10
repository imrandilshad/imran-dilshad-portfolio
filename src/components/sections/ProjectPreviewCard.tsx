import { ArrowUpRight, Lock } from "lucide-react";
import Link from "next/link";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/types/portfolio";

interface ProjectPreviewCardProps {
  project: Project;
  index: number;
}

const visibleTech = 5;

export function ProjectPreviewCard({ project, index }: ProjectPreviewCardProps) {
  const headingId = `project-${project.slug}`;
  const extraTech = project.tech.length - visibleTech;

  return (
    <article
      aria-labelledby={headingId}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-6 transition duration-300 focus-within:border-accent/50 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_30px_80px_-40px_var(--glow)] sm:p-8"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[linear-gradient(90deg,var(--accent),var(--accent-2))] transition-transform duration-500 group-hover:scale-x-100"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] opacity-0 transition duration-500 group-hover:opacity-100"
      />

      <div className="relative flex items-center gap-3 font-mono text-xs">
        <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
        <span aria-hidden="true" className="h-px w-6 bg-line" />
        <span className="tracking-wider text-muted uppercase">{project.category}</span>
        <ArrowUpRight
          className="ml-auto size-5 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
          aria-hidden="true"
        />
      </div>

      <h3 id={headingId} className="relative mt-5 text-2xl font-semibold tracking-tight text-fg">
        {/* Stretched link makes the whole card clickable while keeping one focus stop. */}
        <Link
          href={`/projects/${project.slug}`}
          className="after:absolute after:inset-0 after:rounded-3xl"
        >
          {project.title}
        </Link>
      </h3>
      <p className="relative mt-1.5 text-sm text-muted">{project.context}</p>
      <p className="relative mt-4 leading-relaxed text-pretty text-fg/90">{project.summary}</p>

      <ul className="relative mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
        {project.tech.slice(0, visibleTech).map((tech) => (
          <li key={tech}>
            <Tag>{tech}</Tag>
          </li>
        ))}
        {extraTech > 0 && (
          <li>
            <Tag>+{extraTech}</Tag>
          </li>
        )}
      </ul>

      <div className="relative mt-auto flex flex-col items-start gap-2 border-t border-line pt-5 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <span className="font-medium text-accent">Read case study</span>
        {project.confidential && (
          <span className="flex items-center gap-1.5 text-xs text-muted">
            <Lock className="size-3.5 shrink-0" aria-hidden="true" />
            Confidential client work
          </span>
        )}
      </div>
    </article>
  );
}
