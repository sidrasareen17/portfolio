"use client";

import { SectionContainer, SectionHeader } from "@/components/ui/SectionShell";
import { Tilt3DCard } from "@/components/ui/Tilt3DCard";
import { portfolioData } from "@/data/portfolio";
import { ProjectItem } from "@/types/portfolio";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Layers3,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <SectionContainer id="projects" className="border-t border-white/[0.06]">
      <div
        className="pointer-events-none absolute -left-24 top-32 h-96 w-96 rounded-full bg-radial-lime blur-3xl"
        aria-hidden="true"
      />

      <SectionHeader
        eyebrow="05 // Featured Projects"
        title="Selected Engineering Builds"
        accent="violet"
        description="End-to-end systems spanning real-time cloud observability, hybrid deep learning valuation, and personalized recommendation engines."
      />

      <div className="space-y-9">
        {portfolioData.projects.map((project, index) => {
          const isFeatured = index === 0;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group"
            >
              <Tilt3DCard
                glowColor={index % 2 === 0 ? "lime" : "violet"}
                maxTilt={3.5}
                className={`glass-panel glass-panel-hover rounded-3xl p-7 sm:p-9 lg:p-11 ${
                  isFeatured ? "border-lime-electric/25" : ""
                }`}
              >
                <div className="relative grid gap-9 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-lime-electric">
                        PROJECT {project.number}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300">
                        {project.category}
                      </span>
                      {project.period ? (
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                          <Calendar
                            className="h-3.5 w-3.5 text-violet-soft"
                            aria-hidden="true"
                          />
                          {project.period}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white transition-colors group-hover:text-lime-electric sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 font-mono text-xs uppercase tracking-wider text-violet-soft">
                      {project.subtitle}
                    </p>

                    <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                      {project.summary}
                    </p>

                    <div className="mt-6 inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-obsidian-950/80 px-4 py-2.5 font-mono text-xs text-zinc-300">
                      <Layers3
                        className="h-4 w-4 shrink-0 text-lime-electric"
                        aria-hidden="true"
                      />
                      <span>{project.architectureLayer}</span>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-obsidian-950/75 p-6 sm:p-7 lg:col-span-5">
                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
                        Key Engineering Highlights
                      </h4>
                      <ul className="mt-4 space-y-3">
                        {project.highlights.slice(0, 4).map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-lime-electric"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      {project.highlights.length > 4 ? (
                        <p className="mt-3.5 font-mono text-xs text-zinc-500">
                          +{project.highlights.length - 4} more implementation details
                        </p>
                      ) : null}
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 rounded-full border border-lime-electric/35 bg-lime-electric/10 px-4 py-2.5 font-mono text-xs font-medium text-lime-electric transition-all duration-300 hover:bg-lime-electric hover:text-obsidian-950 hover:shadow-lime-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-electric"
                      >
                        <span>Inspect Full Scope</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs text-zinc-300 hover:border-lime-electric/50 hover:text-white"
                        >
                          <GitBranch className="h-3.5 w-3.5" />
                          <span>Repository</span>
                        </a>
                      ) : null}

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs text-zinc-300 hover:border-violet-pulse/50 hover:text-white"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.article>
          );
        })}
      </div>

      {/* Deep-Dive Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-5 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-7 sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 rounded-full border border-white/10 bg-white/[0.04] p-2 text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2.5 pr-10">
                <span className="font-mono text-xs font-semibold text-lime-electric">
                  PROJECT {selectedProject.number}
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-0.5 font-mono text-[11px] text-zinc-300">
                  {selectedProject.category}
                </span>
                {selectedProject.period ? (
                  <span className="font-mono text-xs text-zinc-400">
                    {selectedProject.period}
                  </span>
                ) : null}
              </div>

              <h3
                id="project-modal-title"
                className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-1.5 font-mono text-xs uppercase tracking-wider text-violet-soft">
                {selectedProject.subtitle}
              </p>

              <div className="mt-5 rounded-2xl border border-white/10 bg-obsidian-950/80 p-4">
                <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                  Pipeline Flow
                </span>
                <p className="mt-1 font-mono text-xs text-lime-electric sm:text-sm">
                  {selectedProject.architectureLayer}
                </p>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                  Complete Engineering Scope
                </h4>
                <ul className="mt-4 space-y-3">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-zinc-200"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-lime-electric"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                  Technologies Used
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </SectionContainer>
  );
}
