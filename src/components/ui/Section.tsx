import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  className?: string;
  /** Optional "view all" link shown beside the heading, used for home-page previews. */
  action?: { label: string; href: string };
  children: ReactNode;
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  className,
  action,
  children,
}: SectionProps) {
  const headingId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={headingId} className={cn("py-20 sm:py-28", className)}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-6 sm:mb-16 md:flex-row md:items-end md:justify-between">
          <Reveal as="header" className="max-w-3xl">
            <p className="mb-4 flex items-center gap-3 font-mono text-xs font-medium tracking-[0.2em] text-accent uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              {eyebrow}
            </p>
            <h2
              id={headingId}
              className="text-3xl font-semibold tracking-tight text-balance text-fg sm:text-4xl lg:text-5xl"
            >
              {title}
            </h2>
            {description && (
              <p className="mt-5 text-base leading-relaxed text-pretty text-muted sm:text-lg">
                {description}
              </p>
            )}
          </Reveal>
          {action && (
            <Link
              href={action.href}
              className="group inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full border border-line bg-surface px-5 text-sm font-medium text-fg transition hover:border-accent/60 hover:text-accent md:self-auto"
            >
              {action.label}
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
