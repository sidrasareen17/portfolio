"use client";

import { SectionContainer, SectionHeader } from "@/components/ui/SectionShell";
import { Tilt3DCard } from "@/components/ui/Tilt3DCard";
import { portfolioData } from "@/data/portfolio";
import { AnimatePresence, motion } from "framer-motion";
import { Brain, Cloud, Code2, Cpu, Layers, Sparkles } from "lucide-react";
import { useState } from "react";

const categoryIcons: Record<string, typeof Code2> = {
  programming: Code2,
  "ai-ml": Brain,
  "ai-emerging": Sparkles,
  "cloud-backend": Cloud,
  "computer-science": Cpu,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const categories = portfolioData.skills;
  const visibleCategories =
    selectedCategory === "all"
      ? categories
      : categories.filter((c) => c.id === selectedCategory);

  const totalSkills = categories.reduce((acc, c) => acc + c.skills.length, 0);

  return (
    <SectionContainer
      id="expertise"
      className="border-t border-white/[0.06] bg-obsidian-900/35"
    >
      <div
        className="pointer-events-none absolute right-0 top-16 h-80 w-80 rounded-full bg-radial-violet blur-3xl"
        aria-hidden="true"
      />

      <SectionHeader
        eyebrow="03 // Technical Expertise"
        title="Capability Architecture & Stack Matrix"
        accent="violet"
        description="Structured across core languages, machine learning, generative AI workflows, cloud monitoring & backend systems, and computer science foundations."
      />

      <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div
          role="tablist"
          aria-label="Filter technical skills by domain"
          className="flex flex-wrap gap-2.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full px-4 py-2 font-mono text-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-electric ${
              selectedCategory === "all"
                ? "bg-lime-electric font-semibold text-obsidian-950 shadow-lime-glow"
                : "border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:text-white"
            }`}
          >
            All Domains ({totalSkills})
          </button>

          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-4 py-2 font-mono text-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-electric ${
                  isActive
                    ? cat.accent === "lime"
                      ? "bg-lime-electric font-semibold text-obsidian-950"
                      : "bg-violet-pulse font-semibold text-white"
                    : "border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {cat.name} ({cat.skills.length})
              </button>
            );
          })}
        </div>

        <div className="flex h-6 shrink-0 items-center gap-2 font-mono text-xs text-zinc-400 lg:w-[270px] lg:justify-end">
          <Layers className="h-4 w-4 shrink-0 text-lime-electric" aria-hidden="true" />
          <span className="truncate whitespace-nowrap">
            {hoveredSkill ? (
              <>
                Inspecting:{" "}
                <span className="text-lime-electric">{hoveredSkill}</span>
              </>
            ) : (
              "Hover any node or filter by domain"
            )}
          </span>
        </div>
      </div>

      {/* Domain Distribution Bar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="glass-panel mb-10 rounded-2xl p-6"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
            Domain Distribution Map
          </span>
          <span className="font-mono text-[11px] text-zinc-400">
            {categories.length} Engineering Pillars
          </span>
        </div>
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-obsidian-950 p-0.5">
          {categories.map((cat) => {
            const pct = (cat.skills.length / totalSkills) * 100;
            const isSelected =
              selectedCategory === "all" || selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-label={`Select ${cat.name} (${cat.skills.length} skills)`}
                onClick={() =>
                  setSelectedCategory(
                    selectedCategory === cat.id ? "all" : cat.id
                  )
                }
                style={{ width: `${pct}%` }}
                className={`mx-0.5 h-full rounded-full transition-all duration-300 ${
                  cat.accent === "lime" ? "bg-lime-electric" : "bg-violet-pulse"
                } ${isSelected ? "opacity-95" : "opacity-25 hover:opacity-55"}`}
              />
            );
          })}
        </div>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {categories.map((cat) => (
            <div key={cat.id} className="flex items-center gap-2 text-xs text-zinc-400">
              <span
                className={`h-2 w-2 rounded-full ${
                  cat.accent === "lime" ? "bg-lime-electric" : "bg-violet-pulse"
                }`}
              />
              <span>{cat.name}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Skill Category Cards Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleCategories.map((category) => {
            const Icon = categoryIcons[category.id] || Code2;
            const isLime = category.accent === "lime";

            return (
              <div
                key={category.id}
                className={`group ${
                  visibleCategories.length === 1
                    ? "md:col-span-2 lg:col-span-3"
                    : ""
                }`}
              >
                <Tilt3DCard
                  glowColor={category.accent}
                  maxTilt={5}
                  className={`glass-panel h-full rounded-3xl p-7 transition-all duration-300 ${
                    isLime
                      ? "hover:border-lime-electric/40"
                      : "hover:border-violet-pulse/45"
                  }`}
                >
                  <div className="relative flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                          isLime
                            ? "border-lime-electric/30 bg-lime-electric/10 text-lime-electric"
                            : "border-violet-pulse/30 bg-violet-pulse/10 text-violet-soft"
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-white">
                          {category.name}
                        </h3>
                        <p className="text-xs text-zinc-400">
                          {category.description}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-zinc-500">
                      0{categories.findIndex((c) => c.id === category.id) + 1}
                    </span>
                  </div>

                  <div className="relative mt-6 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        onMouseEnter={() => setHoveredSkill(skill)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        className={`cursor-default rounded-xl border px-3 py-1.5 font-mono text-xs transition-all duration-200 hover:-translate-y-0.5 ${
                          isLime
                            ? "border-white/10 bg-obsidian-950/80 text-zinc-200 hover:border-lime-electric/50 hover:text-lime-electric"
                            : "border-white/10 bg-obsidian-950/80 text-zinc-200 hover:border-violet-pulse/60 hover:text-violet-soft"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </Tilt3DCard>
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </SectionContainer>
  );
}
