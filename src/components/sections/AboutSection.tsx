"use client";

import { SectionContainer, SectionHeader } from "@/components/ui/SectionShell";
import { Tilt3DCard } from "@/components/ui/Tilt3DCard";
import { portfolioData } from "@/data/portfolio";
import { motion } from "framer-motion";
import { BrainCircuit, CloudCog, Code2, MapPin } from "lucide-react";

const pillarIcons = [BrainCircuit, CloudCog, Code2];

export function AboutSection() {
  const { profile, aboutPillars } = portfolioData;

  return (
    <SectionContainer id="about">
      <SectionHeader
        eyebrow="02 // About Me"
        title="Engineering with Clarity, Models & Systems Thinking"
        accent="lime"
      />

      <div className="grid gap-10 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="glass-panel rounded-3xl p-8 sm:p-10 lg:col-span-7"
        >
          <div className="space-y-6 text-base leading-relaxed text-zinc-300 sm:text-lg">
            {profile.summaryParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className={index === 0 ? "font-normal text-zinc-100" : ""}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-10 grid gap-6 border-t border-white/10 pt-7 sm:grid-cols-2">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Current Base
              </span>
              <p className="mt-2 flex items-center gap-2 font-display text-base font-medium text-white">
                <MapPin className="h-4 w-4 text-lime-electric" aria-hidden="true" />
                {profile.location}
              </p>
            </div>
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Primary Focus
              </span>
              <p className="mt-2 font-display text-base font-medium text-white">
                {profile.specializations.join(" · ")}
              </p>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col gap-5 lg:col-span-5">
          {aboutPillars.map((pillar, index) => {
            const Icon = pillarIcons[index % pillarIcons.length];
            const isLime = pillar.accent === "lime";

            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group"
              >
                <Tilt3DCard
                  glowColor={pillar.accent}
                  maxTilt={6}
                  className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7"
                >
                  <div className="relative flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
                        isLime
                          ? "border-lime-electric/30 bg-lime-electric/10 text-lime-electric"
                          : "border-violet-pulse/30 bg-violet-pulse/10 text-violet-soft"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionContainer>
  );
}
