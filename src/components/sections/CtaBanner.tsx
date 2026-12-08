import { ArrowRight, Download } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { siteConfig } from "@/config/site";
import { profile } from "@/data/profile";

/** Closing call-to-action used at the end of inner pages. */
export function CtaBanner() {
  return (
    <section aria-labelledby="cta-title" className="pb-20 sm:pb-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal className="relative isolate flex flex-col gap-8 overflow-hidden rounded-3xl border border-line bg-surface p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-60" />
          <div
            aria-hidden="true"
            className="absolute -right-24 -bottom-32 -z-10 size-80 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]"
          />
          <div className="max-w-xl">
            <p className="flex items-center gap-2.5 font-mono text-xs text-muted">
              <span
                aria-hidden="true"
                className="animate-pulse-dot size-2 rounded-full bg-emerald-500"
              />
              {profile.availability}
            </p>
            <h2
              id="cta-title"
              className="mt-4 text-2xl font-semibold tracking-tight text-balance text-fg sm:text-3xl"
            >
              Have a role or a product challenge in mind?{" "}
              <span className="text-gradient">Let&apos;s talk.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact" className="group">
              Get in touch
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </ButtonLink>
            <ButtonLink href={siteConfig.resumePath} variant="secondary" download>
              <Download className="size-4" aria-hidden="true" />
              Resume
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
