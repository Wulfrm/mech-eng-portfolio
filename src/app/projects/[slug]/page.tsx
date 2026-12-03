import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { allProjects } from 'contentlayer/generated'
import { formatDate } from '@/lib/utils'
import { ChevronLeft, Clock, Tag, ExternalLink, Github, Star, Users, Wrench, Download } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import Image from 'next/image'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = allProjects.find((p) => p.slug === slug)
  if (!project) return { title: 'Not Found' }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      type: 'website',
      images: project.thumbnail ? [{ url: project.thumbnail }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.description,
      images: project.thumbnail ? [project.thumbnail] : [],
    },
  }
}

export async function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }))
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params
  const project = allProjects.find((p) => p.slug === slug)

  if (!project) notFound()

  const categoryLabels: Record<string, string> = {
    mechanical: 'Mechanical',
    mechatronics: 'Mechatronics',
    research: 'Research',
    design: 'Design',
    manufacturing: 'Manufacturing',
  }

  const categoryColors: Record<string, string> = {
    mechanical: 'bg-qut-blue-100 dark:bg-qut-blue-900/30 text-qut-blue-700 dark:text-qut-blue-300 border-qut-blue-200 dark:border-qut-blue-800',
    mechatronics: 'bg-qut-green-100 dark:bg-qut-green-900/30 text-qut-green-700 dark:text-qut-green-300 border-qut-green-200 dark:border-qut-green-800',
    research: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800',
    design: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800',
    manufacturing: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800',
  }

  const category = categoryLabels[project.category] || project.category
  const categoryStyle = categoryColors[project.category] || categoryColors.mechanical

  const Content = project.body

  return (
    <article className="min-h-screen">
      <header className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-qut-neutral-950 via-qut-neutral-900 to-qut-neutral-800" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width%3D%2260%22 height%3D%2260%22 viewBox%3D%220 0 60 60%22 xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath d%3D%22M0 60L60 0M60 60L0 0%22 stroke%3D%22rgb(255%20255%20255%20%2F%200.03)%22 stroke-width%3D%220.5%22%2F%3E%3C%2Fsvg%3E')" />

        {project.thumbnail && (
          <div className="absolute inset-0 z-0 opacity-15">
            <Image
              src={project.thumbnail}
              alt=""
              fill
              className="object-cover"
              priority
              aria-hidden="true"
            />
          </div>
        )}

        <div className="relative z-10 container-custom">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-qut-neutral-400 hover:text-white transition-colors mb-6"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Projects
          </Link>

          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium uppercase tracking-wider border rounded-full ${categoryStyle}`}>
                {category}
              </span>
              {project.featured && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium uppercase tracking-wider bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 rounded-full">
                  <Star className="w-3 h-3" />
                  Featured
                </span>
              )}
            </div>

            <h1 className="text-display-lg lg:text-display-xl font-display font-bold tracking-tight text-white mb-4 text-balance">
              {project.title}
            </h1>

            <p className="text-qut-blue-300 text-body-lg mb-6 max-w-2xl">{project.subtitle}</p>

            <div className="flex flex-wrap items-center gap-4 text-qut-neutral-400 text-sm mb-6">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {formatDate(project.date)}
              </span>
              {project.duration && (
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {project.duration}
                </span>
              )}
              {project.teamSize && (
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  Team of {project.teamSize}
                </span>
              )}
              {project.role && (
                <span className="flex items-center gap-1">
                  <Wrench className="w-4 h-4" />
                  {project.role}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 text-xs font-medium bg-white/10 text-white/90 border border-white/20 rounded-full">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary gap-2">
                  <Github className="w-4 h-4" />
                  View Code
                </a>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-ghost gap-2">
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              )}
              {project.report && (
                <a href={project.report} target="_blank" rel="noopener noreferrer" className="btn-ghost gap-2">
                  <Download className="w-4 h-4" />
                  Report (PDF)
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="container-custom py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {project.highlight && (
                <div className="card-base p-5 border-l-4 border-qut-blue-500">
                  <h3 className="font-display font-semibold text-qut-neutral-950 dark:text-white mb-2 flex items-center gap-2">
                    <Star className="w-5 h-5 text-qut-blue-500" />
                    Key Achievement
                  </h3>
                  <p className="text-qut-neutral-600 dark:text-qut-neutral-400 text-body-sm">{project.highlight}</p>
                </div>
              )}

              {project.specs && Object.keys(project.specs).length > 0 && (
                <div className="card-base p-5">
                  <h3 className="font-display font-semibold text-qut-neutral-950 dark:text-white mb-4 flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-qut-green-500" />
                    Specifications
                  </h3>
                  <dl className="space-y-3 text-sm">
                    {Object.entries(project.specs).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b border-qut-neutral-200 dark:border-qut-neutral-800 last:border-0">
                        <dt className="font-mono text-xs text-qut-neutral-500 dark:text-qut-neutral-500 uppercase tracking-wider">{key}</dt>
                        <dd className="font-medium text-qut-neutral-950 dark:text-white text-right">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              <div className="card-base p-5">
                <h3 className="font-display font-semibold text-qut-neutral-950 dark:text-white mb-4">Links</h3>
                <div className="space-y-3">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-qut-neutral-600 dark:text-qut-neutral-400 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 transition-colors">
                      <Github className="w-5 h-5" />
                      <span>Source Code</span>
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-qut-neutral-600 dark:text-qut-neutral-400 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 transition-colors">
                      <ExternalLink className="w-5 h-5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {project.report && (
                    <a href={project.report} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-qut-neutral-600 dark:text-qut-neutral-400 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 transition-colors">
                      <Download className="w-5 h-5" />
                      <span>Technical Report</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-3">
            <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
              <Content />
            </div>

            {(project.challenge || project.solution) && (
              <section className="mb-12">
                <h2 className="text-heading-md font-display font-semibold text-qut-neutral-950 dark:text-white mb-6">Challenge & Solution</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.challenge && (
                    <div className="card-base p-6 border-l-4 border-orange-500">
                      <h3 className="font-display font-semibold text-qut-neutral-950 dark:text-white mb-3 flex items-center gap-2">
                        <Wrench className="w-5 h-5 text-orange-500" />
                        Challenge
                      </h3>
                      <p className="text-qut-neutral-600 dark:text-qut-neutral-400">{project.challenge}</p>
                    </div>
                  )}
                  {project.solution && (
                    <div className="card-base p-6 border-l-4 border-qut-green-500">
                      <h3 className="font-display font-semibold text-qut-neutral-950 dark:text-white mb-3 flex items-center gap-2">
                        <Star className="w-5 h-5 text-qut-green-500" />
                        Solution
                      </h3>
                      <p className="text-qut-neutral-600 dark:text-qut-neutral-400">{project.solution}</p>
                    </div>
                  )}
                </div>
              </section>
            )}

            {project.learnings && project.learnings.length > 0 && (
              <section className="mb-12">
                <h2 className="text-heading-md font-display font-semibold text-qut-neutral-950 dark:text-white mb-6">Key Learnings</h2>
                <div className="flex flex-wrap gap-2">
                  {project.learnings.map((learning) => (
                    <span key={learning} className="tag tag-green">{learning}</span>
                  ))}
                </div>
              </section>
            )}

            {project.images && project.images.length > 0 && (
              <section className="mb-12">
                <h2 className="text-heading-md font-display font-semibold text-qut-neutral-950 dark:text-white mb-6">Gallery</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.images.map((image, index) => (
                    <div key={index} className="relative aspect-video rounded-xl overflow-hidden group">
                      <Image
                        src={image}
                        alt={`${project.title} - Image ${index + 1}`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}