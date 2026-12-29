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
import projects, { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const featured = projects.filter((p) => p.featured);
const more = projects.filter((p) => !p.featured);

const ProjectsSection = () => (
  <SectionWrapper id="projects" className="max-w-7xl mx-auto md:min-h-[130vh] px-4">
    <SectionHeader id="projects" title="Projects" desc="Click a card for details" />

    {/* Main projects: one row of three big cards */}
    <div className="mx-auto grid grid-cols-1 gap-6 max-w-xl">
      {featured.map((project) => (
        <ProjectCard key={project.id} project={project} big />
      ))}
    </div>

    {/* Other projects: two per row */}
    <h3 className="mt-24 mb-8 text-center text-2xl font-bold md:text-4xl">More Projects</h3>
    <div className="mx-auto grid max-w-5xl grid-cols-1 md:grid-cols-2 gap-6">
      {more.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  </SectionWrapper>
);

const Cover = ({ project }: { project: Project }) =>
  project.image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={project.image} alt="" className="aspect-[5/3] w-full bg-[#0b0b23] object-contain" />
  ) : (
    <div className="flex aspect-[5/3] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-900 px-4 text-center text-white">
      <span className="font-display text-2xl font-bold md:text-3xl">{project.title}</span>
      <span className="text-sm text-white/70">{project.category}</span>
    </div>
  );

const ProjectCard = ({ project, big }: { project: Project; big?: boolean }) => (
  <ResponsiveDialog>
    <ResponsiveDialogTrigger className="flex h-full w-full bg-transparent">
      <div
        className={cn(
          "flex w-full flex-col overflow-hidden rounded-xl border border-border bg-background/80 text-left backdrop-blur-sm transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-foreground/40",
          big && "lg:min-h-[360px]"
        )}
      >
        <Cover project={project} />
        <div className="flex flex-1 flex-col items-start gap-2 p-5">
          <span className={big ? "text-xl font-semibold" : "text-lg font-semibold"}>{project.title}</span>
          <span className="rounded-lg bg-primary px-2 text-xs text-primary-foreground">{project.category}</span>
          <span className="mt-auto text-xs text-muted-foreground">{project.date}</span>
        </div>
      </div>
    </ResponsiveDialogTrigger>

    <ResponsiveDialogContent className="md:max-w-3xl">
      <div className="max-h-[75vh] overflow-y-auto px-4 py-4 md:px-2" data-lenis-prevent>
        <ResponsiveDialogTitle className="font-display text-xl md:text-2xl">{project.title}</ResponsiveDialogTitle>
        <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
          {project.category} · {project.date}
        </p>
        <ul className="mt-6 list-disc space-y-2 pl-5 text-sm md:text-base">
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span key={item} className="rounded-full border border-border px-3 py-1 text-xs">{item}</span>
          ))}
        </p>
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
);

export default ProjectsSection;