"use client";

import { Neural3DCanvas } from "@/components/ui/Neural3DCanvas";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { Tilt3DCard } from "@/components/ui/Tilt3DCard";
import { portfolioData } from "@/data/portfolio";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Cpu,
  Layers,
  MapPin,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";

export function HeroSection() {
  const { profile } = portfolioData;
  const [specIndex, setSpecIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSpecIndex((prev) => (prev + 1) % profile.specializations.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [profile.specializations.length]);

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-24 pt-32 sm:px-10 md:pt-36 lg:px-14"
    >
      {/* Architectural Grid & Atmospheric Glows */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[size:64px_64px] opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_82%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-36 top-16 h-[500px] w-[500px] rounded-full bg-radial-lime blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-28 bottom-10 h-[520px] w-[520px] rounded-full bg-radial-violet blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-12">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-lime-electric/35 bg-lime-electric/10 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-lime-electric">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {profile.title}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-zinc-300 backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-violet-soft" aria-hidden="true" />
              {profile.location}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-semibold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]"
          >
            <span className="block">{profile.shortName}</span>
            <span className="mt-2 block text-xl font-normal tracking-tight text-zinc-400 sm:text-2xl lg:text-3xl">
              {profile.fullName}
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-8 flex flex-wrap items-center gap-3 text-lg sm:text-2xl"
          >
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-400 sm:text-sm">
              Domain //
            </span>
            <div className="relative h-9 min-w-[260px] overflow-hidden sm:min-w-[360px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={profile.specializations[specIndex]}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                  className="text-gradient-lime absolute inset-0 font-display font-semibold"
                >
                  {profile.specializations[specIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg"
          >
            {profile.summaryParagraphs[0]}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 flex flex-wrap gap-2.5"
          >
            {profile.specializations.map((item) => (
              <span
                key={item}
                className="rounded-xl border border-white/10 bg-obsidian-850/85 px-3.5 py-1.5 font-mono text-xs text-zinc-300"
              >
                {item}
              </span>
            ))}
          </motion.div>

          {/* Signature Button Group */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a href="#projects" className="btn-primary-cyber group">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full bg-white/35 blur-sm transition-transform duration-700 group-hover:animate-shimmer"
              />
              <span>Explore Projects</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a href="#contact" className="btn-secondary-glass group">
              <span>Contact Me</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <ResumeButton variant="ghost" />
          </motion.div>
        </div>

        {/* Right Interactive 3D Viewport + Floating Perspective Telemetry Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.22 }}
          className="relative lg:col-span-5"
        >
          <div className="relative flex min-h-[420px] items-center justify-center sm:min-h-[470px]">
            {/* Live Interactive 3D Geodesic Neural Lattice */}
            <div className="absolute inset-0">
              <Neural3DCanvas />
            </div>

            {/* Interactive 3D Tilt Overlay Card */}
            <div className="group relative z-10 w-full max-w-sm">
              <Tilt3DCard
                glowColor="lime"
                maxTilt={9}
                className="glass-panel rounded-3xl p-6 shadow-glass-card"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <Cpu className="h-4 w-4 text-lime-electric" aria-hidden="true" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-300">
                      3D Neural Core
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-lime-electric">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime-electric" />
                    INTERACTIVE
                  </span>
                </div>

                <div className="mt-5 space-y-3.5">
                  <div className="rounded-2xl border border-white/[0.08] bg-obsidian-950/75 p-3.5 backdrop-blur-sm">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                      Primary Focus
                    </p>
                    <p className="mt-1 font-display text-sm font-medium text-white">
                      AI/ML &amp; Cloud Intelligence
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/[0.08] bg-obsidian-950/75 p-3.5 backdrop-blur-sm">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                      Core Technologies
                    </p>
                    <p className="mt-1 font-display text-sm font-medium leading-snug text-white">
                      Python · Java · FastAPI · PyTorch · Docker
                    </p>
                    <p className="mt-0.5 font-display text-sm font-medium leading-snug text-zinc-300">
                      Scikit-learn · SQL
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/[0.08] bg-obsidian-950/75 p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                        Degree Track
                      </p>
                      <p className="mt-1 font-display text-xs font-medium text-white">
                        B.Tech CSE &apos;27
                      </p>
                    </div>
                    <div className="rounded-2xl border border-violet-pulse/30 bg-violet-pulse/[0.08] p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-violet-soft">
                        GenAI Stack
                      </p>
                      <p className="mt-1 font-display text-xs font-medium leading-snug text-zinc-100">
                        LLMs · RAG · Gemini
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 font-mono text-[11px] text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-cyan-telemetry" />
                    Move cursor to rotate 3D mesh
                  </span>
                  <a
                    href="#projects"
                    className="text-lime-electric hover:underline"
                  >
                    Projects →
                  </a>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
