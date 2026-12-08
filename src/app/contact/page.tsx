import { Contact } from "@/components/sections/Contact";
import { PageHeader } from "@/components/ui/PageHeader";
import { profile } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Contact",
  description: `Get in touch with ${profile.name} about senior frontend and full-stack roles, including remote positions.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Contact"
        title={"Let's start a"}
        highlight={"conversation."}
        description="Hiring for a senior frontend or full-stack role, or have a product challenge to discuss? Email is the fastest way to reach me."
        breadcrumbs={[{ label: "Contact", href: "/contact" }]}
      />
      <Contact />
    </main>
  );
}
