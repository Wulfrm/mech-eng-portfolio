'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { cn, formatDate, calculateReadTime } from '@/lib/utils'
import { FileText, Clock, Tag, ExternalLink, ChevronRight, BookOpen, Code, Zap, Microscope, Briefcase } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const categoryIcons: Record<string, React.ReactNode> = {
  'project-log': <BookOpen className="w-3 h-3" />,
  tutorial: <Code className="w-3 h-3" />,
  analysis: <Microscope className="w-3 h-3" />,
  career: <Briefcase className="w-3 h-3" />,
  opinion: <Zap className="w-3 h-3" />,
}

const categoryLabels: Record<string, string> = {
  'project-log': 'Project Log',
  tutorial: 'Tutorial',
  analysis: 'Analysis',
  career: 'Career',
  opinion: 'Opinion',
}

interface Post {
  slug: string
  title: string
  description: string
  date: string
  updated?: string
  tags: string[]
  category: keyof typeof categoryLabels
  featured: boolean
  thumbnail?: string
  readTime?: number
  content: string
}

const mockPosts: Post[] = [
  {
    slug: 'topology-optimization-fsae-chassis',
    title: 'Topology Optimization for Formula SAE Chassis: A Practical Guide',
    description: 'How we used ANSYS topology optimization to reduce chassis weight by 15% while improving torsional stiffness. Includes mesh setup, manufacturing constraints, and validation.',
    date: '2024-07-15',
    tags: ['FEA', 'Topology Optimization', 'Formula SAE', 'ANSYS', 'Manufacturing'],
    category: 'analysis',
    featured: true,
    thumbnail: '/posts/topology-opt/hero.jpg',
    readTime: 12,
    content: '...',
  },
  {
    slug: 'ros2-control-robotic-arm',
    title: 'Building a ROS 2 Control Pipeline for a 6-DOF Arm',
    description: 'From URDF to hardware interface: lessons learned implementing ros2_control for a custom robotic arm. Covers controller configuration, hardware abstraction, and simulation.',
    date: '2024-05-20',
    updated: '2024-06-10',
    tags: ['ROS2', 'Robotics', 'C++', 'Control Systems', 'Simulation'],
    category: 'tutorial',
    featured: true,
    thumbnail: '/posts/ros2-control/hero.jpg',
    readTime: 18,
    content: '...',
  },
  {
    slug: 'cnc-toolpath-genetic-algorithm',
    title: 'Genetic Algorithms for 5-Axis CNC Toolpath Optimization',
    description: 'My undergraduate research on using NSGA-II to optimize 5-axis milling toolpaths. 23% time reduction vs commercial CAM. Code, results, and what I\'d do differently.',
    date: '2024-03-10',
    tags: ['Optimization', 'Genetic Algorithms', 'CNC', 'Python', 'Research'],
    category: 'analysis',
    featured: false,
    thumbnail: '/posts/cnc-ga/hero.jpg',
    readTime: 15,
    content: '...',
  },
  {
    slug: 'internship-boeing-structures',
    title: 'What I Learned as a Structures Intern at Boeing Defence',
    description: 'Reflections on a summer internship working on F-18 and Wedgetail sustainment. Technical work, culture shock, and the gap between university and industry.',
    date: '2024-02-28',
    tags: ['Internship', 'Boeing', 'Structures', 'Career', 'Industry'],
    category: 'career',
    featured: false,
    thumbnail: '/posts/boeing-intern/hero.jpg',
    readTime: 8,
    content: '...',
  },
  {
    slug: 'gd-t-stacks-mechanical-design',
    title: 'GD&T Stack-Up Analysis: Why Your Parts Don\'t Fit',
    description: 'Practical guide to tolerance stack-up analysis using the RSS and worst-case methods. Includes Excel template, common mistakes, and when to use each approach.',
    date: '2023-11-05',
    tags: ['GD&T', 'Tolerance Analysis', 'Manufacturing', 'Quality', 'ASME Y14.5'],
    category: 'tutorial',
    featured: false,
    thumbnail: '/posts/gd-t-stacks/hero.jpg',
    readTime: 10,
    content: '...',
  },
  {
    slug: 'fsae-chassis-design-retrospective',
    title: 'Formula SAE Chassis Design: A 2-Year Retrospective',
    description: 'Looking back at two years leading the chassis team. Technical decisions, team dynamics, burnout, and what I\'d tell my past self.',
    date: '2023-08-20',
    tags: ['Formula SAE', 'Leadership', 'Chassis Design', 'Team Management', 'Retrospective'],
    category: 'project-log',
    featured: false,
    thumbnail: '/posts/fsae-retro/hero.jpg',
    readTime: 14,
    content: '...',
  },
  {
    slug: 'solidworks-cswp-prep-guide',
    title: 'CSWP Exam Preparation: The Study Guide I Wish I Had',
    description: 'Complete breakdown of the CSWP exam segments, modeling strategies, time management tips, and practice exercises that got me certified on the first attempt.',
    date: '2023-05-12',
    tags: ['SolidWorks', 'CSWP', 'Certification', 'CAD', 'Study Guide'],
    category: 'tutorial',
    featured: false,
    thumbnail: '/posts/cswp-guide/hero.jpg',
    readTime: 11,
    content: '...',
  },
  {
    slug: 'why-mechanical-engineers-should-learn-code',
    title: 'Why Mechanical Engineers Should Learn to Code (Beyond MATLAB)',
    description: 'The case for Python, C++, and version control in modern mechanical engineering. Not to become a developer — to become a better engineer.',
    date: '2023-02-15',
    tags: ['Programming', 'Python', 'C++', 'Career', 'Skills', 'Opinion'],
    category: 'opinion',
    featured: false,
    thumbnail: '/posts/why-code/hero.jpg',
    readTime: 7,
    content: '...',
  },
]

export function Writing() {
  const [filter, setFilter] = useState<'all' | keyof typeof categoryLabels>('all')

  const categories = ['all', ...Object.keys(categoryLabels)] as Array<'all' | keyof typeof categoryLabels>
  const filteredPosts = filter === 'all' ? mockPosts : mockPosts.filter(p => p.category === filter)

  return (
    <section id="writing" className="section-padding" aria-labelledby="writing-heading">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-12 lg:mb-16"
        >
          <header className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-3 py-1 text-xs font-medium uppercase tracking-wider text-qut-green-600 dark:text-qut-green-400 bg-qut-green-50 dark:bg-qut-green-900/30 border border-qut-green-200 dark:border-qut-green-800 rounded-full mb-4">
              Technical Writing
            </span>
            <h2 id="writing-heading" className="text-display-lg font-display font-bold tracking-tight text-qut-neutral-950 dark:text-white mb-4">
              Writing & Articles
            </h2>
            <p className="text-body-lg text-qut-neutral-600 dark:text-qut-neutral-400">
              Technical articles, project retrospectives, tutorials, and career thoughts. Writing helps me think clearly — and hopefully helps others too.
            </p>
          </header>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-10" role="group" aria-label="Article filters">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 flex items-center gap-2',
                filter === cat
                  ? 'bg-qut-green-600 text-white shadow-lg shadow-qut-green-500/25'
                  : 'bg-white dark:bg-qut-neutral-800 text-qut-neutral-600 dark:text-qut-neutral-400 hover:bg-qut-green-50 dark:hover:bg-qut-green-900/30 hover:text-qut-green-600 dark:hover:text-qut-green-400 border border-qut-neutral-200 dark:border-qut-neutral-700'
              )}
              aria-pressed={filter === cat}
            >
              {cat !== 'all' && categoryIcons[cat]}
              {cat === 'all' ? 'All Articles' : categoryLabels[cat]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="card-base group overflow-hidden flex flex-col"
            >
              <div className="relative aspect-video overflow-hidden bg-qut-neutral-100 dark:bg-qut-neutral-800">
                {post.thumbnail ? (
                  <img
                    src={post.thumbnail}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-qut-neutral-400 dark:text-qut-neutral-500">
                    <FileText className="w-12 h-12" aria-hidden="true" />
                  </div>
                )}
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className={cn('tag', filter === 'all' ? 'tag-blue' : 'tag-green')}>
                    {categoryIcons[post.category]}
                    {categoryLabels[post.category]}
                  </span>
                  {post.featured && (
                    <span className="tag tag-orange flex items-center gap-1">
                      <Zap className="w-3 h-3" aria-hidden="true" />
                      Featured
                    </span>
                  )}
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-3 text-xs text-qut-neutral-500 dark:text-qut-neutral-500 mb-3">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {formatDate(post.date)}
                  </span>
                  {post.updated && (
                    <span className="flex items-center gap-1">
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      Updated {formatDate(post.updated)}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {post.readTime || calculateReadTime(post.content)} min read
                  </span>
                </div>

                <h3 className="font-display font-semibold text-qut-neutral-950 dark:text-white group-hover:text-qut-blue-600 dark:group-hover:text-qut-blue-400 transition-colors mb-2 line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-qut-neutral-600 dark:text-qut-neutral-400 text-body-sm mb-4 flex-1 line-clamp-3">{post.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {post.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="tag text-xs">{tag}</span>
                  ))}
                  {post.tags.length > 4 && (
                    <span className="tag text-xs text-qut-neutral-500 dark:text-qut-neutral-500">+{post.tags.length - 4}</span>
                  )}
                </div>

                <Link
                  href={`/writing/${post.slug}`}
                  className="btn-ghost w-full justify-center text-sm py-2"
                >
                  Read Article
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-qut-neutral-500 dark:text-qut-neutral-500">No articles found for this filter.</p>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-qut-neutral-600 dark:text-qut-neutral-400 mb-4">
            More articles coming soon. Want to be notified?
          </p>
          <Button variant="secondary" size="md" className="gap-2">
            <Mail className="w-4 h-4" aria-hidden="true" />
            Subscribe to Updates
          </Button>
        </motion.div>
      </div>
    </section>
  )
}