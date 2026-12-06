import { portfolioData } from "@/data/portfolio";
import { ArrowUp } from "lucide-react";

export function Footer() {
  const { profile, navigation } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-obsidian-950 px-6 py-12 sm:px-10 lg:px-14">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-sm font-semibold text-white">
            {profile.fullName}
          </p>
          <p className="mt-1 font-mono text-xs text-zinc-500">
            {profile.title} · {profile.location} · © {year}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs text-zinc-400 transition-colors hover:text-lime-electric"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition-all hover:border-lime-electric/50 hover:text-lime-electric hover:shadow-lime-glow"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
