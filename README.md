# Personal Software Engineer Portfolio

Portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons** for **Shaikh Sidra Sareen Nisar Ahemad**.

## Getting Started (Windows)

Run these commands inside the project root:

```powershell
# 1. Install dependencies
npm.cmd install

# 2. Run type-check and production build verification
npm.cmd run typecheck
npm.cmd run build

# 3. Start the local development server
npm.cmd run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Updating Your Information

All personal identity, bio, skills, projects, experience, education, certifications, and social/resume links live in a single editable file:

- `src/data/portfolio.ts` (typed via `src/types/portfolio.ts`)

### Adding Your Resume PDF
1. Copy your PDF into `public/resume.pdf`.
2. In `src/data/portfolio.ts`, update `profile.resumeUrl` from `""` to `"/resume.pdf"`.

### Adding GitHub, LinkedIn, and Project Links
- Set `profile.social.githubUrl` and `profile.social.linkedinUrl` in `src/data/portfolio.ts`.
- Set `repoUrl` / `liveUrl` on any item in `projects`, or `credentialUrl` on items in `certifications`.
