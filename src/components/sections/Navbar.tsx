"use client";

import { portfolioData } from "@/data/portfolio";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = portfolioData.navigation.map((item) => item.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const updateActive = () => {
      const triggerY = window.innerHeight * 0.35;
      let current = "";

      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > triggerY) {
          current = `#${el.id}`;
          break;
        }
      }

      if (
        !current &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 40
      ) {
        current = `#${elements[elements.length - 1].id}`;
      }

      setActiveSection(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-5 pt-4 sm:px-8 lg:px-12">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "glass-panel shadow-glass-card"
            : "border border-white/[0.07] bg-obsidian-950/65 backdrop-blur-md"
        }`}
      >
        <a
          href="#top"
          className="group flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-electric"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-lime-electric/45 bg-lime-electric/10 font-display text-xs font-bold tracking-wider text-lime-electric transition-all duration-300 group-hover:scale-105 group-hover:bg-lime-electric group-hover:text-obsidian-950 group-hover:shadow-lime-glow">
            {portfolioData.profile.monogram}
          </span>
          <span className="hidden font-display text-sm font-medium tracking-tight text-white sm:inline-block">
            {portfolioData.profile.shortName}
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {portfolioData.navigation.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-electric ${
                    isActive ? "text-lime-electric" : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-lime-electric/25 bg-lime-electric/10"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">
            <ResumeButton variant="nav" />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-200 transition-colors hover:border-lime-electric/40 hover:text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="glass-panel mx-auto mt-2.5 max-w-7xl rounded-2xl p-4 lg:hidden"
          >
            <ul className="grid gap-1 sm:grid-cols-2">
              {portfolioData.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      activeSection === item.href
                        ? "bg-lime-electric/10 text-lime-electric"
                        : "text-zinc-200 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-white/10 pt-3">
              <ResumeButton variant="primary" className="w-full" />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
