import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Lock, Sparkles, Target } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/types/portfolio";
import { ArchitectureFlow } from "./ArchitectureFlow";

interface ProjectCaseStudyProps {
  project: Project;
  previous: Project;
  next: Project;
}

export function ProjectCaseStudy({ project, previous, next }: ProjectCaseStudyProps) {
  return (
    <section aria-label={`${project.title} case study`} className="py-16 sm:py-24">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
        <div className="space-y-12">
          <Reveal className="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1 bg-[linear-gradient(180deg,var(--accent),var(--accent-2))]"
            />
            <h2 className="flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.2em] text-accent uppercase">
              <Target className="size-4" aria-hidden="true" />
              The challenge
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-pretty text-fg">{project.challenge}</p>
          </Reveal>

          <Reveal>
            <h2 className="text-2xl font-semibold tracking-tight text-fg">My contributions</h2>
            <ul className="mt-6 space-y-3">
              {project.contributions.map((item, index) => (
                <li
                  key={item}
                  className="flex gap-4 rounded-2xl border border-line bg-surface p-5 transition duration-300 hover:border-accent/50"
                >
                  <span className="mt-1 font-mono text-xs text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="leading-relaxed text-fg">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <h2 className="flex items-center gap-2.5 text-2xl font-semibold tracking-tight text-fg">
              <Sparkles className="size-5 text-accent" aria-hidden="true" />
              Key features
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-3 rounded-xl border border-line bg-surface-2/50 px-4 py-3.5 text-sm text-fg"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft">
                    <Check className="size-3.5 text-accent" aria-hidden="true" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <ArchitectureFlow steps={project.flow} label={`${project.title} solution flow`} />
          </Reveal>

          <Reveal delay={0.08} className="rounded-xl border border-line bg-surface p-5">
            <h2 className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
              Tech stack
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
              {project.tech.map((tech) => (
                <li key={tech}>
                  <Tag highlight>{tech}</Tag>
                </li>
              ))}
            </ul>
          </Reveal>

          {project.links && project.links.length > 0 && (
            <ul className="flex flex-wrap gap-3">
              {project.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                  >
                    {link.label}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}

          {project.confidential && (
            <p className="flex gap-2.5 rounded-xl border border-dashed border-line p-4 text-xs leading-relaxed text-muted">
              <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              Enterprise client work — described at a high level. Source code, data, and internal
              systems are confidential.
            </p>
          )}
        </aside>
      </div>

      <nav
        aria-label="More case studies"
        className="mx-auto mt-20 grid w-full max-w-6xl gap-4 px-5 sm:grid-cols-2 sm:px-8"
      >
        <Link
          href={`/projects/${previous.slug}`}
          className="group flex min-h-11 flex-col gap-1 rounded-2xl border border-line bg-surface p-5 transition hover:border-accent/50"
        >
          <span className="flex items-center gap-1.5 font-mono text-xs text-muted">
            <ArrowLeft
              className="size-3.5 transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Previous
          </span>
          <span className="font-medium text-fg group-hover:text-accent">{previous.title}</span>
        </Link>
        <Link
          href={`/projects/${next.slug}`}
          className="group flex min-h-11 flex-col items-end gap-1 rounded-2xl border border-line bg-surface p-5 text-right transition hover:border-accent/50"
        >
          <span className="flex items-center gap-1.5 font-mono text-xs text-muted">
            Next
            <ArrowRight
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
          <span className="font-medium text-fg group-hover:text-accent">{next.title}</span>
        </Link>
      </nav>
    </section>
  );
}
