import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Typewriter } from "@/components/animations/Typewriter";
import { buildBreadcrumbJsonLd, serializeJsonLd } from "@/lib/structured-data";
import { cssVars } from "@/lib/utils";
import type { Breadcrumb } from "@/types/portfolio";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  /** Optional trailing phrase rendered with the accent gradient. */
  highlight?: string;
  description?: string;
  /** Trail after "Home"; the last item is the current page. */
  breadcrumbs: Breadcrumb[];
  children?: ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  highlight,
  description,
  breadcrumbs,
  children,
}: PageHeaderProps) {
  const trail: Breadcrumb[] = [{ label: "Home", href: "/" }, ...breadcrumbs];
  const fullTitle = highlight ? `${title} ${highlight}` : title;

  return (
    <header className="relative isolate overflow-hidden border-b border-line pt-32 pb-16 sm:pt-40 sm:pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBreadcrumbJsonLd(trail)) }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_70%_70%_at_30%_0%,black,transparent)]"
      />
      <div aria-hidden="true" className="absolute -top-48 -left-24 -z-10">
        <div className="animate-blob size-[440px] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
      </div>
      <div aria-hidden="true" className="absolute -top-10 right-[6%] -z-10">
        <div
          className="animate-blob size-[320px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent-2)_18%,transparent),transparent)]"
          style={cssVars({ "--delay": "-8s" })}
        />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="animate-fade-up">
          <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-muted">
            {trail.map((crumb, index) => {
              const isCurrent = index === trail.length - 1;
              return (
                <li key={crumb.href} className="flex items-center gap-1.5">
                  {isCurrent ? (
                    <span aria-current="page" className="text-accent">
                      {crumb.label}
                    </span>
                  ) : (
                    <>
                      <Link href={crumb.href} className="transition hover:text-fg">
                        {crumb.label}
                      </Link>
                      <ChevronRight className="size-3" aria-hidden="true" />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <p className="mt-8 flex items-center gap-3 font-mono text-xs font-medium tracking-[0.2em] text-accent uppercase">
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-4xl text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-fg sm:text-5xl lg:text-6xl">
          <span className="sr-only">{fullTitle}</span>
          <Typewriter
            segments={[
              { text: highlight ? `${title} ` : title },
              ...(highlight ? [{ text: highlight, className: "text-gradient" }] : []),
            ]}
          />
        </h1>
        {description && (
          <p
            className="animate-fade-up mt-6 max-w-2xl text-base leading-relaxed text-pretty text-muted sm:text-lg"
            style={cssVars({ "--delay": "120ms" })}
          >
            {description}
          </p>
        )}
        {children && (
          <div className="animate-fade-up mt-10" style={cssVars({ "--delay": "200ms" })}>
            {children}
          </div>
        )}
      </div>
    </header>
  );
}
