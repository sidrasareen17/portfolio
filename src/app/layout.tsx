import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { portfolioData } from "@/data/portfolio";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${portfolioData.profile.fullName} | ${portfolioData.profile.title}`,
  description:
    "Software Engineer specializing in AI/ML Engineering, Intelligent Systems, and Cloud Applications. Based in Pune.",
  keywords: [
    "Shaikh Sidra Sareen Nisar Ahemad",
    "Software Engineer",
    "AI/ML Engineering",
    "Intelligent Systems",
    "Cloud Applications",
    "Python",
    "FastAPI",
    "PyTorch",
    "XGBoost",
    "Pune",
  ],
  authors: [{ name: portfolioData.profile.fullName }],
  openGraph: {
    title: `${portfolioData.profile.fullName} — ${portfolioData.profile.title}`,
    description: portfolioData.profile.introHeadline,
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#040508",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-obsidian-950 text-zinc-100 antialiased selection:bg-lime-electric/25">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-lime-electric focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-obsidian-950 focus:outline-none"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
