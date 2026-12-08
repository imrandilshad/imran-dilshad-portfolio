import { CtaBanner } from "@/components/sections/CtaBanner";
import { Services } from "@/components/sections/Services";
import { WorkProcess } from "@/components/sections/WorkProcess";
import { PageHeader } from "@/components/ui/PageHeader";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Services",
  description:
    "Frontend engineering, React and Next.js applications, full-stack development, API integration, enterprise applications, and AI-powered integrations.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Services"
        title={"Where I add the"}
        highlight={"most value."}
        description="Senior frontend and full-stack engineering for teams building complex, data-heavy products â€” from the first component to production support."
        breadcrumbs={[{ label: "Services", href: "/services" }]}
      />
      <Services />
      <WorkProcess />
      <CtaBanner />
    </main>
  );
}
