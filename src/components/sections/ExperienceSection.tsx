"use client";

import { SectionContainer, SectionHeader } from "@/components/ui/SectionShell";
import { portfolioData } from "@/data/portfolio";
import { motion } from "framer-motion";
import { Briefcase, Calendar, Globe, Terminal } from "lucide-react";

export function ExperienceSection() {
  return (
    <SectionContainer
      id="experience"
      className="border-t border-white/[0.06] bg-obsidian-900/35"
    >
      <SectionHeader
        eyebrow="06 // Professional Experience"
        title="Industry Experience & Applied ML Delivery"
        accent="lime"
      />

      <div className="relative space-y-8 pl-6 before:absolute before:bottom-4 before:left-2 before:top-4 before:w-px before:bg-gradient-to-b before:from-lime-electric before:via-violet-pulse before:to-transparent sm:pl-10 sm:before:left-3">
        {portfolioData.experience.map((exp, index) => (
          <motion.article
            key={exp.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            className="glass-panel glass-panel-hover relative rounded-3xl p-7 sm:p-9"
          >
            <span
              className="absolute -left-[25px] top-9 flex h-4 w-4 items-center justify-center rounded-full border border-lime-electric bg-obsidian-950 shadow-[0_0_16px_rgba(200,255,0,0.75)] sm:-left-[35px]"
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-lime-electric" />
            </span>

            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-lime-electric">
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{exp.organization}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                  {exp.role}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-zinc-200">
                  <Globe className="h-3.5 w-3.5 text-violet-soft" aria-hidden="true" />
                  {exp.mode}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-lime-electric/25 bg-lime-electric/10 px-3.5 py-1.5 text-lime-electric">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {exp.period}
                </span>
              </div>
            </div>

            <ul className="mt-6 space-y-3.5">
              {exp.highlights.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300 sm:text-base"
                >
                  <Terminal
                    className="mt-1 h-4 w-4 shrink-0 text-violet-soft"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-5">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/10 bg-obsidian-950/75 px-3 py-1.5 font-mono text-xs text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </SectionContainer>
  );
}
