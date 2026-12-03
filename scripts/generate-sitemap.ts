import { writeFileSync } from 'fs'
import { join } from 'path'

const baseUrl = 'https://oscar-portfolio.vercel.app'

const staticPages = [
  '',
  '#projects',
  '#skills',
  '#experience',
  '#education',
  '#writing',
  '#contact',
]

const generateSitemap = () => {
  const today = new Date().toISOString().split('T')[0]

  const urls = staticPages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastmod: today,
    changefreq: 'weekly',
    priority: page === '' ? 1.0 : 0.8,
  }))

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.url}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`

  const outputPath = join(process.cwd(), 'public', 'sitemap.xml')
  writeFileSync(outputPath, sitemap)
  console.log(`Sitemap generated at ${outputPath}`)
}

generateSitemap()