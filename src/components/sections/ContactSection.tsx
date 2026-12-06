"use client";

import { SectionContainer, SectionHeader } from "@/components/ui/SectionShell";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { portfolioData } from "@/data/portfolio";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { FormEvent, useState } from "react";

export function ContactSection() {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleComposeSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || "Visitor"}`
    );
    const emailBody = encodeURIComponent(
      `Hi ${profile.shortName},\n\n${message.trim()}\n\n— ${senderName.trim() || "Portfolio Visitor"}`
    );
    window.location.href = `mailto:${profile.email}?subject=${emailSubject}&body=${emailBody}`;
  };

  const hasGithub = Boolean(profile.social.githubUrl.trim());
  const hasLinkedin = Boolean(profile.social.linkedinUrl.trim());

  return (
    <SectionContainer
      id="contact"
      className="border-t border-white/[0.06] bg-obsidian-900/40"
    >
      <div
        className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-radial-lime blur-3xl"
        aria-hidden="true"
      />

      <SectionHeader
        eyebrow="09 // Contact"
        title="Let’s Build Something Intelligent"
        accent="lime"
        description="Open to software engineering, AI/ML engineering, and cloud application opportunities."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-panel flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-5"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
              Direct Reach
            </span>
            <h3 className="mt-3 font-display text-2xl font-semibold text-white">
              {profile.fullName}
            </h3>
            <p className="mt-1 text-sm text-zinc-400">{profile.title}</p>

            <div className="mt-7 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-obsidian-950/75 p-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  Email
                </span>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="truncate font-mono text-sm text-lime-electric hover:underline"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-zinc-200 transition-colors hover:border-lime-electric/45 hover:text-lime-electric"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-lime-electric" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-obsidian-950/75 p-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  Location
                </span>
                <p className="mt-1.5 flex items-center gap-2 text-sm text-zinc-200">
                  <MapPin className="h-4 w-4 text-violet-soft" aria-hidden="true" />
                  {profile.location}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Profiles
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {hasGithub ? (
                  <a
                    href={profile.social.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-lime-electric/50 hover:text-lime-electric"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-xs text-zinc-500">
                    <Github className="h-4 w-4" />
                    <span>GitHub (Adding soon)</span>
                  </span>
                )}

                {hasLinkedin ? (
                  <a
                    href={profile.social.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-violet-pulse/50 hover:text-violet-soft"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-xs text-zinc-500">
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn (Adding soon)</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <ResumeButton variant="primary" className="w-full" />
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08 }}
          onSubmit={handleComposeSubmit}
          className="glass-panel rounded-3xl p-7 sm:p-9 lg:col-span-7"
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="font-display text-xl font-semibold text-white">
                Compose a Message
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Opens your default email client pre-addressed to {profile.email}.
              </p>
            </div>
            <Mail className="h-5 w-5 text-lime-electric" aria-hidden="true" />
          </div>

          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono text-xs text-zinc-300"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-white/10 bg-obsidian-950/80 px-4 py-3.5 text-sm text-white placeholder-zinc-600 transition-colors focus:border-lime-electric focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-xs text-zinc-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Software / AI Engineering Role"
                  className="w-full rounded-xl border border-white/10 bg-obsidian-950/80 px-4 py-3.5 text-sm text-white placeholder-zinc-600 transition-colors focus:border-lime-electric focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-xs text-zinc-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details about the role, collaboration, or project..."
                className="w-full resize-y rounded-xl border border-white/10 bg-obsidian-950/80 px-4 py-3.5 text-sm text-white placeholder-zinc-600 transition-colors focus:border-lime-electric focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-xs text-zinc-400 underline-offset-4 hover:text-lime-electric hover:underline"
              >
                Or open blank email directly
              </a>
              <button type="submit" className="btn-primary-cyber group">
                <span>Open in Mail App</span>
                <Send
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </motion.form>
      </div>
    </SectionContainer>
  );
}
