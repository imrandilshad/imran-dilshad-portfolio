import type { MetadataRoute } from "next";
import { navItems, siteConfig } from "@/config/site";
import { featuredProjects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = navItems.map((item) => ({
    url: `${siteConfig.url}${item.href}`,
    lastModified: siteConfig.lastUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const caseStudies = featuredProjects.map((project) => ({
    url: `${siteConfig.url}/projects/${project.slug}`,
    lastModified: siteConfig.lastUpdated,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [
    {
      url: siteConfig.url,
      lastModified: siteConfig.lastUpdated,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...pages,
    ...caseStudies,
  ];
}
