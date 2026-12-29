import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseStudyPage } from "@/components/sections/ProjectCaseStudyPage";
import { getProjectBySlug, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project not found" };
  }

  const ogImage =
    project.media.type === "themed-image"
      ? project.media.dark
      : project.media.type === "image"
        ? project.media.src
        : project.media.type === "slideshow"
          ? project.media.slides[0]?.light ?? "/images/projects/studora-light.webp"
          : "/images/projects/studora-light.webp";

  return {
    title: project.title,
    description: project.summary.en,
    alternates: {
      canonical: `/projects/${project.slug}/`,
    },
    openGraph: {
      title: `${project.title} — Naufal Abrar Afifi`,
      description: project.summary.en,
      url: `/projects/${project.slug}/`,
      images: [ogImage],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  return <ProjectCaseStudyPage project={project} />;
}
