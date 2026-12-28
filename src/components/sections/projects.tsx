"use client";
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  ResponsiveDialog,
  ResponsiveDialogContent,
  ResponsiveDialogTitle,
  ResponsiveDialogTrigger,
} from "../ui/responsive-dialog";
import { FloatingDock } from "../ui/floating-dock";
import projects, { Project } from "@/data/projects";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const ProjectsSection = () => (
  <SectionWrapper id="projects" className="max-w-7xl mx-auto md:min-h-[130vh] px-4">
    <SectionHeader id="projects" title="Projects" desc="Click a card for details" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  </SectionWrapper>
);

const ProjectCard = ({ project }: { project: Project }) => (
  <div className="flex items-start justify-center">
    <ResponsiveDialog>
      <ResponsiveDialogTrigger className="bg-transparent flex justify-center w-full">
        <div className="group w-full max-w-[400px] overflow-hidden rounded-lg border border-border bg-background/80 text-left backdrop-blur-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.src} alt="" className="sp-shot aspect-[5/3] w-full bg-[#0b0b23] object-contain" />
          <div className="flex flex-col items-start gap-1 p-4">
            <span className="text-lg">{project.title}</span>
            <span className="text-xs bg-primary text-primary-foreground rounded-lg px-2">{project.category}</span>
          </div>
        </div>
      </ResponsiveDialogTrigger>

      <ResponsiveDialogContent className="md:max-w-3xl">
        <div className="max-h-[75vh] overflow-y-auto px-4 py-4 md:px-2" data-lenis-prevent>
          <ResponsiveDialogTitle className="font-display text-xl md:text-2xl">{project.title}</ResponsiveDialogTitle>
          <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
            {project.category} · {project.date}
          </p>
          <div className="my-6 flex justify-center md:justify-start">
            <FloatingDock items={project.skills} />
          </div>
          <ul className="list-disc space-y-2 pl-5 text-sm md:text-base">
            {project.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">Tech stack: {project.stack}</p>
          <Link
            href={project.github}
            target="_blank"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground"
          >
            View on GitHub <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </ResponsiveDialogContent>
    </ResponsiveDialog>
  </div>
);

export default ProjectsSection;
