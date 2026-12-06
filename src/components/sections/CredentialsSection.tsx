"use client";

import { SectionContainer, SectionHeader } from "@/components/ui/SectionShell";
import { Tilt3DCard } from "@/components/ui/Tilt3DCard";
import { portfolioData } from "@/data/portfolio";
import { motion } from "framer-motion";
import {
  Award,
  Calendar,
  ExternalLink,
  GraduationCap,
  MapPin,
  ShieldCheck,
} from "lucide-react";

export function CredentialsSection() {
  return (
    <SectionContainer id="credentials" className="border-t border-white/[0.06]">
      <div className="grid gap-14 lg:grid-cols-12">
        <div id="education" className="scroll-mt-28 lg:col-span-6">
          <SectionHeader
            eyebrow="07 // Education"
            title="Academic Foundation"
            accent="lime"
          />

          <div className="space-y-5">
            {portfolioData.education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group"
              >
                <Tilt3DCard
                  glowColor="lime"
                  maxTilt={5}
                  className="glass-panel glass-panel-hover rounded-3xl p-7 sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-lime-electric/30 bg-lime-electric/10 text-lime-electric">
                      <GraduationCap className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-zinc-300">
                      <Calendar
                        className="h-3.5 w-3.5 text-lime-electric"
                        aria-hidden="true"
                      />
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold text-white sm:text-2xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 text-base font-medium text-zinc-200">
                    {edu.institution}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                    <MapPin className="h-3.5 w-3.5 text-violet-soft" aria-hidden="true" />
                    {edu.location}
                  </p>

                  <div className="mt-7 border-t border-white/10 pt-5">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                      Core Coursework Focus
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {edu.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-lg border border-white/10 bg-obsidian-950/75 px-3 py-1.5 font-mono text-xs text-zinc-300"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>

        <div id="certifications" className="scroll-mt-28 lg:col-span-6">
          <SectionHeader
            eyebrow="08 // Certifications"
            title="Verified Learning"
            accent="violet"
          />

          <div className="space-y-5">
            {portfolioData.certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <Tilt3DCard
                  glowColor="violet"
                  maxTilt={5}
                  className="glass-panel glass-panel-hover rounded-3xl p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-pulse/35 bg-violet-pulse/10 text-violet-soft">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-violet-soft">
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          {cert.issuer}
                        </span>
                        <h3 className="mt-1.5 font-display text-lg font-semibold text-white sm:text-xl">
                          {cert.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-zinc-400">
                          {cert.focus}
                        </p>
                      </div>
                    </div>

                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View credential for ${cert.title}`}
                        className="rounded-full border border-white/10 p-2 text-zinc-300 transition-colors hover:border-lime-electric/40 hover:text-lime-electric"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    ) : null}
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
