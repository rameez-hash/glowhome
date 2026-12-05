import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Projects } from "@/components/sections/Projects";
import { keywordsFor } from "@/lib/keywords";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Lighting Projects in Pakistan | Glow Home",
  description:
    "Explore Glow Home lighting projects: luxury residences, decorative interiors, architectural LED, track lighting, chandeliers, and commercial spaces across Pakistan.",
  path: "/projects",
  keywords: [
    ...keywordsFor("Lighting in Pakistan", "Commercial & Office Lighting"),
    "Architectural Lighting Pakistan",
    "Hotel Lighting",
    "Restaurant Lighting",
  ],
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Selected work in light and living"
        description="A look at residences, interiors, and commercial environments shaped by Glow Home lighting and automation."
      />
      <Projects />
    </>
  );
}
