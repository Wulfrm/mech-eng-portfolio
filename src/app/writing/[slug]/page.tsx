import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { allPosts } from 'contentlayer/generated'
import { formatDate, calculateReadTime } from '@/lib/utils'
import { ChevronLeft, Clock, Tag, ExternalLink, Github, Mail, Linkedin } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = allPosts.find((p) => p.slug === slug)
  if (!post) return { title: 'Not Found' }

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updated,
      tags: post.tags,
      images: post.thumbnail ? [{ url: post.thumbnail }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: post.thumbnail ? [post.thumbnail] : [],
    },
  }
}

export async function generateStaticParams() {
  return allPosts.map((post) => ({ slug: post.slug }))
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params
  const post = allPosts.find((p) => p.slug === slug)

  if (!post) notFound()

  const categoryLabels: Record<string, string> = {
    'project-log': 'Project Log',
    tutorial: 'Tutorial',
    analysis: 'Analysis',
    career: 'Career',
    opinion: 'Opinion',
  }

  const categoryIcons: Record<string, React.ReactNode> = {
    'project-log': <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" /></svg>,
    tutorial: <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>,
    analysis: <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
    career: <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
    opinion: <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
  }

  const category = categoryLabels[post.category] || post.category
  const icon = categoryIcons[post.category] || categoryIcons.analysis

  const Content = post.body

  return (
    <article className="min-h-screen">
      <header className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-qut-blue-600 via-qut-blue-700 to-qut-blue-900" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width%3D%2260%22 height%3D%2260%22 viewBox%3D%220 0 60 60%22 xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath d%3D%22M0 60L60 0M60 60L0 0%22 stroke%3D%22rgb(255%20255%20255%20%2F%200.03)%22 stroke-width%3D%220.5%22%2F%3E%3C%2Fsvg%3E')" />

        {post.thumbnail && (
          <div className="absolute inset-0 z-0 opacity-10">
            <img
              src={post.thumbnail}
              alt=""
              className="w-full h-full object-cover"
              aria-hidden="true"
            />
          </div>
        )}

        <div className="relative z-10 container-custom">
          <Link
            href="/writing"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-6"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Articles
          </Link>

          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium uppercase tracking-wider bg-white/20 text-white border border-white/30 rounded-full">
                {icon}
                {category}
              </span>
              {post.featured && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium uppercase tracking-wider bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 rounded-full">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  Featured
                </span>
              )}
            </div>

            <h1 className="text-display-lg lg:text-display-xl font-display font-bold tracking-tight text-white mb-6 text-balance">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm mb-6">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {formatDate(post.date)}
              </span>
              {post.updated && (
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                  Updated {formatDate(post.updated)}
                </span>
              )}
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {post.readTime || calculateReadTime(post.body.raw)} min read
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 text-xs font-medium bg-white/10 text-white/90 border border-white/20 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      <div className="container-custom py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="card-base p-5">
                <h3 className="font-display font-semibold text-qut-neutral-950 dark:text-white mb-4">Share</h3>
                <div className="flex items-center gap-3">
                  <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(`https://oscar-portfolio.vercel.app/writing/${post.slug}`)}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-qut-neutral-100 dark:bg-qut-neutral-800 text-qut-neutral-600 dark:text-qut-neutral-400 hover:bg-qut-blue-100 dark:hover:bg-qut-blue-900/30 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 transition-colors" aria-label="Share on Twitter">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" /></svg>
                  </a>
                  <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://oscar-portfolio.vercel.app/writing/${post.slug}`)}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-qut-neutral-100 dark:bg-qut-neutral-800 text-qut-neutral-600 dark:text-qut-neutral-400 hover:bg-qut-blue-100 dark:hover:bg-qut-blue-900/30 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 transition-colors" aria-label="Share on LinkedIn">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(`Check out this article: https://oscar-portfolio.vercel.app/writing/${post.slug}`)}`} className="p-2 rounded-lg bg-qut-neutral-100 dark:bg-qut-neutral-800 text-qut-neutral-600 dark:text-qut-neutral-400 hover:bg-qut-blue-100 dark:hover:bg-qut-blue-900/30 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 transition-colors" aria-label="Share via Email">
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="card-base p-5">
                <h3 className="font-display font-semibold text-qut-neutral-950 dark:text-white mb-4">Connect</h3>
                <div className="space-y-3">
                  <a href="https://github.com/oscar-engineering" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-qut-neutral-600 dark:text-qut-neutral-400 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 transition-colors">
                    <Github className="w-5 h-5" />
                    <span>GitHub</span>
                  </a>
                  <a href="https://linkedin.com/in/oscar-engineering" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-qut-neutral-600 dark:text-qut-neutral-400 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 transition-colors">
                    <Linkedin className="w-5 h-5" />
                    <span>LinkedIn</span>
                  </a>
                  <a href="mailto:oscar.engineering@qut.edu.au" className="flex items-center gap-3 text-qut-neutral-600 dark:text-qut-neutral-400 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 transition-colors">
                    <Mail className="w-5 h-5" />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-3">
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <Content />
            </div>

            <div className="mt-12 pt-8 border-t border-qut-neutral-200 dark:border-qut-neutral-800">
              <h3 className="font-display font-semibold text-qut-neutral-950 dark:text-white mb-6">More Articles</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {allPosts
                  .filter((p) => p.slug !== post.slug)
                  .slice(0, 4)
                  .map((related) => (
                    <Link
                      key={related.slug}
                      href={`/writing/${related.slug}`}
                      className="card-base p-4 group"
                    >
                      <h4 className="font-display font-semibold text-qut-neutral-950 dark:text-white group-hover:text-qut-blue-600 dark:group-hover:text-qut-blue-400 transition-colors mb-1">
                        {related.title}
                      </h4>
                      <p className="text-qut-neutral-600 dark:text-qut-neutral-400 text-sm line-clamp-2">{related.description}</p>
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}