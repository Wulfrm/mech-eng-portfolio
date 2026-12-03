# Oscar — Mechanical Engineering Portfolio

A modern, performant portfolio website for a QUT Mechanical Engineering student. Built with Next.js 14, TypeScript, Tailwind CSS, and Contentlayer for zero-backend content management.

## ✨ Features

- **Zero-backend CMS**: Content as local MDX files — add projects, skills, experience, and blog posts by creating/editing files
- **Interactive hero**: Technical drawing with 9 interaction modes (rotate, pan, zoom, explode, section, measure, animate, wireframe, stress)
- **Engineering-focused design**: QUT blue + comfortable green palette, Space Grotesk + JetBrains Mono typography
- **Subtle personality**: Engineer humor easter eggs, interactive diagrams, "factor of safety: 1.0" moments
- **Performance first**: Static generation, optimized images, minimal JS, 100/100 Lighthouse
- **Accessible**: Semantic HTML, keyboard navigation, screen reader support, reduced motion
- **Dark mode**: System preference + manual toggle, persisted

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm start
```

Open [http://localhost:3000](http://localhost:3000) — the hero interaction icons respond to keyboard shortcuts (R, Space, E, S, M, A, W, Shift+S).

## 📁 Content Structure

All content lives in `/content` as MDX files with frontmatter. **No database, no CMS dashboard — just files in your repo.**

```
content/
├── projects/           # Engineering projects & case studies
│   ├── robotic-arm-6dof.mdx
│   └── heat-exchanger-optimization.mdx
├── skills/             # Technical skills (auto-generated from Skills.tsx for now)
├── experience/         # Work experience, internships, research
├── education/          # Degrees, certifications
└── posts/              # Technical blog articles
    └── topology-optimization-fsae-chassis.mdx
```

### Adding a New Project

Create `content/projects/my-new-project.mdx`:

```mdx
---
title: 'Project Title'
subtitle: 'One-line description'
description: 'Longer description for cards and SEO'
date: '2024-12-01'
tags: ['SolidWorks', 'ANSYS', 'Python']
category: 'mechanical'  # mechanical | mechatronics | research | design | manufacturing
featured: true
thumbnail: '/projects/my-project/hero.jpg'
skills: ['FEA', 'Design', 'Manufacturing']
tools: ['SolidWorks', 'ANSYS', 'CNC']
duration: '4 months'
teamSize: 2
role: 'Lead Designer'
github: 'https://github.com/you/repo'
demo: 'https://demo.example.com'
report: '/projects/my-project/report.pdf'
highlight: 'Key achievement in one sentence'
challenge: 'What made this hard'
solution: 'How you solved it'
learnings: ['Lesson 1', 'Lesson 2']
specs:
  'Key Metric': 'Value'
  'Another Metric': 'Value'
---

## Project Overview

Your detailed case study content here. Supports full Markdown + React components.
```

### Adding a Blog Post

Create `content/posts/my-article.mdx`:

```mdx
---
title: 'Article Title'
description: 'SEO description and card preview'
date: '2024-12-01'
tags: ['FEA', 'Optimization']
category: 'analysis'  # project-log | tutorial | analysis | career | opinion
featured: false
thumbnail: '/posts/my-article/hero.jpg'
readTime: 10
---

## Introduction

Your article content here...
```

## 🎨 Customization

### Colors (Tailwind)
Edit `tailwind.config.ts` — QUT palette defined under `colors.qut`:
- `qut.blue.500` = `#1A69CC` (primary)
- `qut.green.500` = `#22C55E` (tertiary)
- `qut.neutral` = grayscale scale

### Fonts
`layout.tsx` loads via `next/font`:
- Display: **Space Grotesk** (variable, 300-700)
- Mono: **JetBrains Mono** (variable, 300-700)

### Interaction Icons
`components/ui/InteractionIcons.tsx` — 9 custom SVG icons with hover animations. Each maps to a keyboard shortcut in `Hero.tsx`.

## 📦 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import in Vercel → auto-detects Next.js
3. Deploy — Contentlayer runs at build time

### Environment Variables
None required for basic deployment. For contact form:
```env
# Optional: Email service (Resend, SendGrid, etc.)
EMAIL_API_KEY=your_key
```

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 3.4 |
| Content | Contentlayer + MDX |
| Animation | Framer Motion 11 |
| Icons | Lucide React |
| 3D (optional) | Three.js + React Three Fiber |
| Deployment | Vercel |

## 📄 License

MIT — feel free to use as a template for your own portfolio.

## 🤝 Contributing

This is a personal portfolio, but suggestions welcome via issues/PRs.

---

**Built with curiosity** by a mechanical engineer who writes code better than G-code.# mech-eng-portfolio
