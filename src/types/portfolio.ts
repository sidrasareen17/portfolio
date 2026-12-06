export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLinks {
  githubUrl: string;
  linkedinUrl: string;
}

export interface PersonalProfile {
  fullName: string;
  shortName: string;
  monogram: string;
  title: string;
  specializations: string[];
  location: string;
  email: string;
  resumeUrl: string;
  resumeLabel: string;
  social: SocialLinks;
  summaryParagraphs: string[];
  introHeadline: string;
  introSubtext: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  mode: string;
  period: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  period?: string;
  category: string;
  technologies: string[];
  summary: string;
  highlights: string[];
  architectureLayer: string;
  repoUrl?: string;
  liveUrl?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  accent: "lime" | "violet";
  description: string;
  skills: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
  credentialUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  focusAreas: string[];
}

export interface PortfolioData {
  navigation: NavItem[];
  profile: PersonalProfile;
  aboutPillars: {
    title: string;
    description: string;
    accent: "lime" | "violet";
  }[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
}
