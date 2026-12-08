import { About } from "@/components/sections/About";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Education } from "@/components/sections/Education";
import { PageHeader } from "@/components/ui/PageHeader";
import { profile } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About",
  description: `About ${profile.name}: ${profile.summary}`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="About"
        title={`Hi, I'm ${profile.name}.`}
        highlight={`${profile.role}.`}
        description={profile.summary}
        breadcrumbs={[{ label: "About", href: "/about" }]}
      />
      <About />
      <Education />
      <CtaBanner />
    </main>
  );
}
