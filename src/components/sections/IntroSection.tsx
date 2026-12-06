"use client";

import { portfolioData } from "@/data/portfolio";
import { motion } from "framer-motion";

export function IntroSection() {
  const { introHeadline, introSubtext, specializations } = portfolioData.profile;

  return (
    <section
      aria-label="Professional introduction"
      className="relative border-y border-white/[0.07] bg-obsidian-900/55 px-6 py-20 sm:px-10 md:py-28 lg:px-14"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="grid gap-10 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-3">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-lime-electric">
              01 // Introduction
            </span>
            <div className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:items-start">
              {specializations.map((spec) => (
                <span
                  key={spec}
                  className="font-mono text-[11px] text-zinc-500"
                >
                  — {spec}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-9">
            <p className="font-display text-2xl font-medium leading-[1.22] tracking-tight text-white sm:text-3xl lg:text-[2.5rem]">
              {introHeadline}
            </p>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {introSubtext}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
