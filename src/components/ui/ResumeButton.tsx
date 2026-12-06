"use client";

import { portfolioData } from "@/data/portfolio";
import { AnimatePresence, motion } from "framer-motion";
import { Download, FileText, Mail, X } from "lucide-react";
import { useEffect, useState } from "react";

interface ResumeButtonProps {
  variant?: "primary" | "ghost" | "nav";
  className?: string;
}

export function ResumeButton({
  variant = "ghost",
  className = "",
}: ResumeButtonProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const { resumeUrl, resumeLabel, email, fullName } = portfolioData.profile;
  const hasResume = Boolean(resumeUrl && resumeUrl.trim().length > 0);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  const baseStyles =
    variant === "primary"
      ? "btn-primary-cyber group"
      : variant === "nav"
        ? "inline-flex items-center justify-center gap-2 rounded-full border border-lime-electric/40 bg-lime-electric/10 px-4 py-2 font-mono text-xs font-medium tracking-wide text-lime-electric transition-all duration-300 hover:border-lime-electric hover:bg-lime-electric hover:text-obsidian-950 hover:shadow-lime-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-electric"
        : "btn-ghost-editorial group";

  if (hasResume) {
    return (
      <a
        href={resumeUrl}
        download="Sidra_Sareen_Resume.pdf"
        className={`${baseStyles} ${className}`}
        aria-label={`Download ${fullName} resume`}
      >
        <Download className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
        <span>{resumeLabel}</span>
      </a>
    );
  }

  const mailtoSubject = encodeURIComponent(`Resume Request — ${fullName}`);
  const mailtoBody = encodeURIComponent(
    `Hello ${portfolioData.profile.shortName},\n\nI visited your portfolio and would like to request a copy of your latest resume.\n\nBest regards,`
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        className={`${baseStyles} ${className}`}
      >
        <Download className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
        <span>{resumeLabel}</span>
      </button>

      <AnimatePresence>
        {modalOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-5 backdrop-blur-md"
            onClick={() => setModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-dialog-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              className="glass-panel relative w-full max-w-md rounded-3xl p-7 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close resume dialog"
                className="absolute right-5 top-5 rounded-full border border-white/10 p-1.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-lime-electric/30 bg-lime-electric/10 text-lime-electric">
                <FileText className="h-5 w-5" />
              </div>

              <h3
                id="resume-dialog-title"
                className="font-display text-xl font-semibold text-white"
              >
                Resume Download Setup
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                The downloadable PDF resume has not been attached yet. You can
                request the latest copy directly by email, or place your PDF at{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-lime-electric">
                  public/resume.pdf
                </code>{" "}
                and set{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-lime-electric">
                  resumeUrl: &quot;/resume.pdf&quot;
                </code>{" "}
                in{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
                  src/data/portfolio.ts
                </code>
                .
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                  className="btn-primary-cyber flex-1"
                >
                  <Mail className="h-4 w-4" />
                  <span>Request via Email</span>
                </a>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="btn-ghost-editorial"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
