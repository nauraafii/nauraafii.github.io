"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { EngineeringFocusSection } from "@/components/sections/EngineeringFocusSection";
import { ContactSection } from "@/components/sections/ContactSection";
import type { Project } from "@/data/projects";

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleInspectProject = (project: Project) => {
    setSelectedProject(project);
    setDialogOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <HeroSection onInspectProject={handleInspectProject} />
        <ProjectsSection
          selectedProject={selectedProject}
          dialogOpen={dialogOpen}
          onSelectProject={handleInspectProject}
          onDialogOpenChange={setDialogOpen}
        />
        <EngineeringFocusSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
