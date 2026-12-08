import { Briefcase, Download, MapPin } from "lucide-react";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Experience } from "@/components/sections/Experience";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/config/site";
import { experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";

const currentRole = experiences.find((job) => job.current);

export const metadata = createPageMetadata({
  title: "Experience",
  description: `${profile.yearsOfExperience} years of professional experience across ${experiences.length} companies — from React developer to ${profile.role} building enterprise retail platforms.`,
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Career journey"
        title={"From React developer to"}
        highlight={`${profile.role}.`}
        description={`${profile.yearsOfExperience} years and ${experiences.length} companies of building dashboards, client products, and enterprise retail platforms — each role adding more ownership across the stack.`}
        breadcrumbs={[{ label: "Experience", href: "/experience" }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          {currentRole && (
            <p className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm text-fg">
              <Briefcase className="size-4 text-accent" aria-hidden="true" />
              Currently at <span className="font-medium">{currentRole.company}</span>
            </p>
          )}
          <p className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm text-fg">
            <MapPin className="size-4 text-accent" aria-hidden="true" />
            {profile.location}
          </p>
          <ButtonLink href={siteConfig.resumePath} variant="secondary" download>
            <Download className="size-4" aria-hidden="true" />
            Download Resume
          </ButtonLink>
        </div>
      </PageHeader>
      <Experience />
      <CtaBanner />
    </main>
  );
}
