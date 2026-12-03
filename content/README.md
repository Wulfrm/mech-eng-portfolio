# Content Management Guide

This directory contains all portfolio content as **MDX files** (Markdown + frontmatter). Adding new items = creating a new file. No database, no CMS login, no deploy hooks.

## 📂 Directory Structure

```
content/
├── projects/       # Engineering projects & case studies
├── experience/     # Work experience, internships, research
├── education/      # Degrees, diplomas, certifications
└── posts/          # Technical blog articles
```

## ✍️ Adding a New Project

**File**: `content/projects/your-project-slug.mdx`

```mdx
---
title: 'Project Title'
subtitle: 'One-line tagline for cards'
description: '2-3 sentence summary for previews & SEO'
date: '2024-12-01'
updated: '2024-12-15'        # optional
tags: ['SolidWorks', 'ANSYS', 'Python', 'CNC']
category: 'mechanical'        # mechanical | mechatronics | research | design | manufacturing
featured: false               # true = shows in hero carousel
thumbnail: '/projects/your-project/hero.jpg'
images: ['/projects/your-project/1.jpg', '/projects/your-project/2.jpg']
skills: ['FEA', 'Design for Manufacturing', 'GD&T']
tools: ['SolidWorks', 'ANSYS Mechanical', 'Fusion 360 CAM']
duration: '4 months'
teamSize: 3
role: 'Lead Mechanical Engineer'
github: 'https://github.com/you/repo'
demo: 'https://your-demo.com'
report: '/projects/your-project/report.pdf'
highlight: 'One-sentence key achievement'
challenge: 'What made this technically difficult'
solution: 'How you overcame it'
learnings: ['Lesson 1', 'Lesson 2', 'Lesson 3']
specs:
  'DOF': 6
  'Payload': '2 kg'
  'Repeatability': '±0.1 mm'
---

## Project Overview

Full case study content here. Supports:

- **Markdown**: headings, lists, tables, code blocks, blockquotes
- **Images**: `![Alt](/projects/your-project/diagram.png)`
- **Math**: `$E = mc^2$` or `$$F = ma$$`
- **Mermaid diagrams**: ```mermaid ... ```
- **Custom components**: `<ComponentName />` (if registered)
```

### Category Colors

| Category | Tag Color | Icon |
|----------|-----------|------|
| `mechanical` | Blue | ⚙️ |
| `mechatronics` | Green | ⚡ |
| `research` | Purple | 🔬 |
| `design` | Orange | 📐 |
| `manufacturing` | Blue | 🏭 |

### Featured Projects

Set `featured: true` for your best 2-3 projects. They get priority display.

## 📝 Adding a Blog Post

**File**: `content/posts/your-article-slug.mdx`

```mdx
---
title: 'Article Title'
description: 'SEO meta description & card preview'
date: '2024-12-01'
updated: '2024-12-10'         # optional
tags: ['FEA', 'Optimization', 'Python']
category: 'analysis'           # project-log | tutorial | analysis | career | opinion
featured: false
thumbnail: '/posts/your-article/hero.jpg'
readTime: 12                  # auto-calculated if omitted
---

## Introduction

Your article content...
```

### Post Categories

| Category | Label | Icon |
|----------|-------|------|
| `project-log` | Project Log | 📓 |
| `tutorial` | Tutorial | 💻 |
| `analysis` | Analysis | 🔬 |
| `career` | Career | 💼 |
| `opinion` | Opinion | ⚡ |

## 🖼️ Images

Place images in `public/projects/` or `public/posts/` matching your slug:

```
public/
├── projects/
│   └── your-project/
│       ├── hero.jpg        # 16:9, ~1200px wide
│       ├── 1.jpg
│       └── 2.jpg
└── posts/
    └── your-article/
        └── hero.jpg
```

**Recommended**: WebP/AVIF, <200KB each. Use `next/image` optimization automatically.

## 🎓 Adding Education/Experience

Currently defined in `components/sections/ExperienceEducation.tsx` as TypeScript objects. To move to MDX:

1. Create `content/experience/your-role.mdx` and `content/education/your-degree.mdx`
2. Update `ExperienceEducation.tsx` to fetch from Contentlayer
3. See `contentlayer.config.ts` for document type definitions

## 🔧 Frontmatter Reference

### Project Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | ✅ | Project name |
| `subtitle` | string | ✅ | Short tagline |
| `description` | string | ✅ | Preview text |
| `date` | ISO date | ✅ | Completion date |
| `updated` | ISO date | | Last update |
| `tags` | string[] | ✅ | Tech stack keywords |
| `category` | enum | ✅ | Section grouping |
| `featured` | boolean | | Hero priority |
| `thumbnail` | string | | Card image path |
| `images` | string[] | | Gallery images |
| `skills` | string[] | ✅ | Skill tags shown |
| `tools` | string[] | | Software/hardware |
| `duration` | string | | e.g. "6 months" |
| `teamSize` | number | | Team members |
| `role` | string | | Your role |
| `github` | URL | | Source code |
| `demo` | URL | | Live demo |
| `report` | URL | | PDF report |
| `highlight` | string | | One-line win |
| `challenge` | string | | Technical difficulty |
| `solution` | string | | Your approach |
| `learnings` | string[] | | Bullet lessons |
| `specs` | object | | Key: value table |

### Post Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | ✅ | Article title |
| `description` | string | ✅ | Preview/SEO |
| `date` | ISO date | ✅ | Publish date |
| `updated` | ISO date | | Revision date |
| `tags` | string[] | ✅ | Topic tags |
| `category` | enum | ✅ | Content type |
| `featured` | boolean | | Highlight |
| `thumbnail` | string | | Hero image |
| `readTime` | number | | Minutes (auto) |

## 🚀 Workflow

1. **Create file** in appropriate `content/` subdirectory
2. **Add images** to `public/` matching paths
3. **Commit & push** to GitHub
4. **Vercel auto-deploys** — Contentlayer regenerates at build time
5. **Live in ~60 seconds**

No build step locally needed — `npm run dev` hot-reloads content changes.

## 💡 Tips

- **Slug = filename** (without `.mdx`) — used in URLs
- **Dates**: ISO 8601 (`YYYY-MM-DD`) for proper sorting
- **Tags**: Reuse existing tags for filtering consistency
- **Specs object**: Keys become table headers, values become cells
- **Markdown tables**: Supported for complex data
- **Code blocks**: Language-tagged for syntax highlighting