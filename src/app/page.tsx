"use client";

import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import About from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import Contact from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { ExperienceDetail } from "@/components/ExperienceDetail";
import { ProjectDetail } from "@/components/ProjectDetail";
import { Footer } from "@/components/Footer";
import { experiences } from "@/data/experienceData";
import { projects } from "@/data/projectsData";
import type { Experience as ExperienceType } from "@/data/experienceData";
import type { Project as ProjectType } from "@/data/projectsData";

export default function Home() {
  const [selectedExperience, setSelectedExperience] = useState<ExperienceType | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(null);

  const handleExperienceClick = (experienceId: string) => {
    const experience = experiences.find((exp) => exp.id === experienceId);
    if (experience) {
      setSelectedExperience(experience);
    }
  };

  const handleProjectClick = (projectId: string) => {
    const project = projects.find((proj) => proj.id === projectId);
    if (project) {
      setSelectedProject(project);
    }
  };

  const handleExperienceBack = () => {
    setSelectedExperience(null);
  };

  const handleProjectBack = () => {
    setSelectedProject(null);
  };

  // 如果选中了某个项目，显示项目详情页
  if (selectedProject) {
    return (
      <main className="min-h-screen">
        <ProjectDetail project={selectedProject} onBack={handleProjectBack} />
      </main>
    );
  }

  // 如果选中了某个经历，显示经历详情页
  if (selectedExperience) {
    return (
      <main className="min-h-screen">
        <ExperienceDetail experience={selectedExperience} onBack={handleExperienceBack} />
      </main>
    );
  }

  // 否则显示正常的首页
  return (
    <main className="min-h-screen">
      <Navigation />     
      <Hero />
      <About />
      <Experience onExperienceClick={handleExperienceClick} />
      <Projects onProjectClick={handleProjectClick} />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}
