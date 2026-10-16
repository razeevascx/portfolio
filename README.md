<div align="center">

# RAZEEV PORTFOLIO

*A Cyber-Minimalist professional portfolio blending high-tech precision with atmospheric wonder.*

![Last Commit](https://img.shields.io/github/last-commit/razeevascx/portfolio?style=for-the-badge&logo=git&logoColor=D9E0EE&labelColor=1E202B&color=8ad7eb)
![TypeScript](https://img.shields.io/badge/typescript-100%25-1E202B?style=for-the-badge&logo=typescript&logoColor=3178C6&color=86dbd7)


**Built with:**

![Next.js](https://img.shields.io/badge/Next.js-1E202B?style=for-the-badge&logo=nextdotjs&logoColor=ffffff)
![React](https://img.shields.io/badge/React-1E202B?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-1E202B?style=for-the-badge&logo=typescript&logoColor=3178C6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-1E202B?style=for-the-badge&logo=tailwindcss&logoColor=06B6D4)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-1E202B?style=for-the-badge&logo=framer&logoColor=0055FF)
![Notion](https://img.shields.io/badge/Notion-1E202B?style=for-the-badge&logo=notion&logoColor=ffffff)
![Cal.com](https://img.shields.io/badge/Cal.com-1E202B?style=for-the-badge&logo=cal.com&logoColor=ffffff)

</div>

## Overview

This is the professional portfolio of **Rajeev Puri**, a Software Engineer specializing in modern web technologies. The site is designed as a sophisticated digital workspace, rooted in a **Cyber-Minimalist** aesthetic that emphasizes focus through high-contrast design, tactile textures, and atmospheric motion.

Built with **Next.js 16** and **React 19**, it serves as both a showcase of technical expertise and a functional platform for blogging, project management, and professional networking.

## Features

- **Cyber-Minimalist Design** — A dark-first aesthetic featuring dot-matrix patterns, topographic maps, and aurora light effects.
- **Dynamic Content Pipeline** — Seamless integration with **Notion** for blog posts and project data, combined with **MDX** for high-fidelity content.
- **Tactile Motion** — Atmospheric transitions and interactive UI elements powered by **Framer Motion**.
- **Live Integrations** — Real-time GitHub repository stats, verified **Credly** certifications, and **Cal.com** booking.
- **Modern Tech Stack** — Leveraging Next.js Turbopack, Tailwind CSS 4, and React Server Components for peak performance.

## Tech Stack

- **Frontend:** [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/), [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **CMS & Data:** [Notion API](https://developers.notion.com/), [MDX](https://mdxjs.com/), [GitHub API](https://docs.github.com/en/rest)
- **UI Components:** [Shadcn UI](https://ui.shadcn.com/), [Lucide Icons](https://lucide.dev/)
- **Integrations:** [Cal.com](https://cal.com/), [Credly](https://www.credly.com/)
- **Analytics:** [Vercel Analytics & Speed Insights](https://vercel.com/analytics)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20+)
- [Bun](https://bun.sh/) or [pnpm](https://pnpm.io/)

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/razeevascx/portfolio.git
   ```

2. **Navigate to the project directory**
   ```bash
   cd portfolio
   ```

3. **Install dependencies**
   ```bash
   bun install

   ```

4. **Configure environment variables**
   Create a `.env` file in the root directory and add your credentials:
   ```env
   NOTION_TOKEN=your_token
   NOTION_DATABASE_ID=your_db_id
   GITHUB_TOKEN=your_token
   ```

5. **Start the development server**
   ```bash
   bun dev
   ```

6. **Verify installation**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Image storage

Site artwork and the project fallback image live in the Cloudflare R2 `portfolio` bucket,
under `site/`, served from `https://assests.rajeevpuri.com.np`. Unused `ogbg.png`
and `oglogo.png` are preserved under `archive/` in the same bucket.
Only `public/logo.svg` and Next.js's `app/opengraph-image.png` remain local.
Images supplied by Notion keep their existing remote sources.

## License

This project is licensed under the **ISC License** — see the [package.json](package.json) file for details.

## Support

- **Issues:** [GitHub Issues](https://github.com/razeevascx/portfolio/issues)
