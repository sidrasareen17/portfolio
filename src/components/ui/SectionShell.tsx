"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  accent?: "lime" | "violet";
  description?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  accent = "lime",
  description,
}: SectionHeaderProps) {
  const dotColor =
    accent === "lime"
      ? "bg-lime-electric shadow-[0_0_14px_rgba(200,255,0,0.85)]"
      : "bg-violet-pulse shadow-[0_0_14px_rgba(139,92,246,0.85)]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 md:mb-16"
    >
      <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 backdrop-blur-sm">
        <span className={`h-2 w-2 rounded-full ${dotColor}`} aria-hidden="true" />
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-300">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}

export function SectionContainer({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-28 px-6 py-24 sm:px-10 md:py-32 lg:px-14 ${className}`}
    >
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}
