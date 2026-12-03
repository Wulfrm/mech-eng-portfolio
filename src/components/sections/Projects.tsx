'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, ChevronRight, ChevronDown, FolderOpen, Star, Clock, Users, Wrench, Zap } from 'lucide-react'
import { cn, formatDate } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { tag } from '@/components/ui/Button'

const categoryColors: Record<string, string> = {
  mechanical: 'tag-blue',
  mechatronics: 'tag-green',
  research: 'tag-purple',
  design: 'tag-orange',
  manufacturing: 'tag tag-blue',
}

const categoryIcons: Record<string, React.ReactNode> = {
  mechanical: <Wrench className="w-3 h-3" />,
  mechatronics: <Zap className="w-3 h-3" />,
  research: <Star className="w-3 h-3" />,
  design: <FolderOpen className="w-3 h-3" />,
  manufacturing: <Users className="w-3 h-3" />,
}

interface Project {
  slug: string
  title: string
  subtitle: string
  description: string
  date: string
  tags: string[]
  category: string
  featured: boolean
  thumbnail?: string
  images?: string[]
  skills: string[]
  tools?: string[]
  duration?: string
  teamSize?: number
  role?: string
  github?: string
  demo?: string
  report?: string
  highlight?: string
  challenge?: string
  solution?: string
  learnings?: string[]
  specs?: Record<string, unknown>
  year: string
}

const mockProjects: Project[] = [
  {
    slug: 'robotic-arm-6dof',
    title: '6-DOF Robotic Arm',
    subtitle: 'Design, Analysis & Control',
    description: 'A complete 6-degree-of-freedom robotic arm designed from concept to working prototype. Includes kinematic modelling, FEA validation, and ROS-based control system.',
    date: '2024-08-15',
    tags: ['SolidWorks', 'ANSYS', 'ROS2', 'Python', 'C++', 'Control Systems'],
    category: 'mechatronics',
    featured: true,
    thumbnail: '/projects/robotic-arm/hero.jpg',
    images: ['/projects/robotic-arm/1.jpg', '/projects/robotic-arm/2.jpg', '/projects/robotic-arm/3.jpg'],
    skills: ['Mechanical Design', 'Finite Element Analysis', 'Robotics', 'Control Theory', 'Manufacturing'],
    tools: ['SolidWorks', 'ANSYS Mechanical', 'ROS2', 'Arduino', 'CNC', '3D Printing'],
    duration: '6 months',
    teamSize: 3,
    role: 'Lead Mechanical Designer',
    github: 'https://github.com/example/robotic-arm',
    demo: 'https://example.com/robotic-arm-demo',
    report: '/projects/robotic-arm/report.pdf',
    highlight: 'Achieved 0.1mm repeatability at end-effector under 2kg payload',
    challenge: 'Balancing structural stiffness with weight constraints while maintaining workspace requirements',
    solution: 'Topology optimization reduced link weight by 34% while maintaining safety factor >3.5',
    learnings: ['Topology optimization workflow', 'ROS2 control pipeline', 'CNC machining tolerances', 'System integration challenges'],
    specs: {
      'DOF': 6,
      'Payload': '2 kg',
      'Reach': '850 mm',
      'Repeatability': '±0.1 mm',
      'Weight': '12.5 kg',
      'Max Speed': '2 m/s',
    },
    year: '2024',
  },
  {
    slug: 'heat-exchanger-optimization',
    title: 'Shell-and-Tube Heat Exchanger Optimization',
    subtitle: 'CFD Analysis & Topology Optimization',
    description: 'Thermal-fluid analysis and topology optimization of a shell-and-tube heat exchanger for improved effectiveness with reduced pressure drop and material usage.',
    date: '2024-03-20',
    tags: ['ANSYS Fluent', 'SpaceClaim', 'MATLAB', 'Heat Transfer', 'Optimization'],
    category: 'mechanical',
    featured: true,
    thumbnail: '/projects/heat-exchanger/hero.jpg',
    images: ['/projects/heat-exchanger/1.jpg', '/projects/heat-exchanger/2.jpg'],
    skills: ['CFD', 'Heat Transfer', 'Optimization', 'Thermal Analysis'],
    tools: ['ANSYS Fluent', 'ANSYS SpaceClaim', 'MATLAB', 'Python'],
    duration: '3 months',
    teamSize: 2,
    role: 'Thermal Analyst',
    github: 'https://github.com/example/heat-exchanger-opt',
    report: '/projects/heat-exchanger/report.pdf',
    highlight: '18% effectiveness improvement with 22% pressure drop reduction',
    challenge: 'Complex turbulent flow with conjugate heat transfer across multiple domains',
    solution: 'Adjoint-based topology optimization with k-ω SST turbulence model',
    learnings: ['Adjoint optimization', 'Turbulence modelling', 'Mesh independence studies', 'Experimental validation'],
    specs: {
      'Effectiveness': '0.78 → 0.92',
      'Pressure Drop': '45 → 35 kPa',
      'Material Reduction': '28%',
      'Flow Rate': '0.5 kg/s',
      'ΔT': '60°C',
    },
    year: '2024',
  },
  {
    slug: 'formula-sae-chassis',
    title: 'Formula SAE Chassis Design',
    subtitle: 'Torsional Stiffness & Crash Structure',
    description: 'Spaceframe chassis design for QUT Motorsport Formula SAE vehicle. Torsional stiffness optimization, impact attenuation, and manufacturing documentation.',
    date: '2023-11-10',
    tags: ['SolidWorks', 'ANSYS', 'GD&T', 'Welding', 'Composite', 'Rules Compliance'],
    category: 'design',
    featured: true,
    thumbnail: '/projects/fsae-chassis/hero.jpg',
    images: ['/projects/fsae-chassis/1.jpg', '/projects/fsae-chassis/2.jpg', '/projects/fsae-chassis/3.jpg', '/projects/fsae-chassis/4.jpg'],
    skills: ['Chassis Design', 'Structural Analysis', 'Composite Structures', 'Manufacturing', 'Team Leadership'],
    tools: ['SolidWorks', 'ANSYS Mechanical', 'CATIA', 'Hand Tools', 'TIG Welding'],
    duration: '8 months',
    teamSize: 8,
    role: 'Chassis Technical Lead',
    github: 'https://github.com/qutmotorsport/chassis-2024',
    highlight: 'Achieved 3200 Nm/° torsional stiffness — top 3 in Australasia',
    challenge: 'FSAE rules compliance while maximizing stiffness-to-weight ratio',
    solution: 'Iterative FEA-driven design with triangulated bulkheads and carbon fiber reinforcement',
    learnings: ['FSAE rule interpretation', 'Welding fixture design', 'Composite layup', 'Project management'],
    specs: {
      'Torsional Stiffness': '3200 Nm/°',
      'Weight': '28.5 kg',
      'Material': '4130 Chromoly + CFRP',
      'Wheelbase': '1525 mm',
      'Track Width': '1200 mm',
    },
    year: '2023',
  },
  {
    slug: 'pneumatic-gripper',
    title: 'Adaptive Pneumatic Gripper',
    subtitle: 'Underactuated Compliant Mechanism',
    description: 'Soft robotic gripper using underactuated compliant mechanisms for handling irregular objects. Designed for food handling applications with FDA-compliant materials.',
    date: '2023-06-15',
    tags: ['Soft Robotics', 'Compliant Mechanisms', '3D Printing', 'Silicone Casting', 'Control'],
    category: 'research',
    featured: false,
    thumbnail: '/projects/pneumatic-gripper/hero.jpg',
    images: ['/projects/pneumatic-gripper/1.jpg', '/projects/pneumatic-gripper/2.jpg'],
    skills: ['Soft Robotics', 'Compliant Mechanisms', 'Additive Manufacturing', 'Materials'],
    tools: ['SolidWorks', 'PrusaSlicer', 'Silicone Casting', 'Arduino', 'Python'],
    duration: '4 months',
    teamSize: 2,
    role: 'Mechanical Designer',
    github: 'https://github.com/example/adaptive-gripper',
    demo: 'https://example.com/gripper-demo',
    highlight: 'Handles objects 10mm–120mm diameter with single actuation',
    challenge: 'Achieving stable grasp on fragile items without force sensors',
    solution: 'Compliant finger design with geometric self-adaptation and material damping',
    learnings: ['Silicone molding', 'Compliant mechanism synthesis', 'Food-safe materials', 'Rapid prototyping'],
    specs: {
      'Actuation': 'Pneumatic (0.6 MPa)',
      'Grasp Range': '10–120 mm',
      'Max Force': '8 N per finger',
      'Weight': '180 g',
      'Materials': 'TPU 95A + Ecoflex 00-30',
    },
    year: '2023',
  },
  {
    slug: 'cnc-milling-optimizer',
    title: 'CNC Toolpath Optimization',
    subtitle: 'Genetic Algorithm for 5-Axis Milling',
    description: 'Research project developing a genetic algorithm to optimize 5-axis CNC toolpaths for minimum machining time while avoiding collisions and respecting machine kinematics.',
    date: '2022-10-01',
    tags: ['Python', 'Genetic Algorithms', 'G-Code', '5-Axis CNC', 'Collision Detection'],
    category: 'research',
    featured: false,
    thumbnail: '/projects/cnc-optimizer/hero.jpg',
    images: ['/projects/cnc-optimizer/1.jpg'],
    skills: ['Optimization Algorithms', 'CNC Programming', 'Computational Geometry', 'Python'],
    tools: ['Python', 'NumPy', 'SciPy', 'OpenCASCADE', 'Fusion 360'],
    duration: '5 months',
    teamSize: 1,
    role: 'Independent Research',
    github: 'https://github.com/example/cnc-optimizer',
    report: '/projects/cnc-optimizer/thesis.pdf',
    highlight: '23% average machining time reduction vs. commercial CAM',
    challenge: 'High-dimensional search space with non-convex constraints',
    solution: 'Multi-objective GA with adaptive mutation and collision-checking via BVH',
    learnings: ['Evolutionary algorithms', 'BVH collision detection', 'G-code generation', 'Research methodology'],
    specs: {
      'Time Reduction': '23% avg',
      'Axes': 5,
      'Test Parts': 12,
      'Algorithm': 'NSGA-II',
      'Population': 200,
    },
    year: '2022',
  },
]

export function Projects() {
  const [filter, setFilter] = useState<'all' | 'featured' | string>('all')
  const [expandedProject, setExpandedProject] = useState<string | null>(null)

  const categories = ['all', 'featured', ...new Set(mockProjects.map(p => p.category))]
  const filteredProjects = filter === 'all'
    ? mockProjects
    : filter === 'featured'
    ? mockProjects.filter(p => p.featured)
    : mockProjects.filter(p => p.category === filter)

  return (
    <section id="projects" className="section-padding" aria-labelledby="projects-heading">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-12 lg:mb-16"
        >
          <header className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-3 py-1 text-xs font-medium uppercase tracking-wider text-qut-blue-600 dark:text-qut-blue-400 bg-qut-blue-50 dark:bg-qut-blue-900/30 border border-qut-blue-200 dark:border-qut-blue-800 rounded-full mb-4">
              Selected Work
            </span>
            <h2 id="projects-heading" className="text-display-lg font-display font-bold tracking-tight text-qut-neutral-950 dark:text-white mb-4">
              Engineering Projects
            </h2>
            <p className="text-body-lg text-qut-neutral-600 dark:text-qut-neutral-400">
              A collection of mechanical, mechatronic, and research projects from university, competitions, and independent work.
              Each project includes technical details, analysis results, and lessons learned.
            </p>
          </header>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-10" role="group" aria-label="Project filters">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-full transition-all duration-200',
                filter === cat
                  ? 'bg-qut-blue-600 text-white shadow-lg shadow-qut-blue-500/25'
                  : 'bg-qut-neutral-100 dark:bg-qut-neutral-800 text-qut-neutral-600 dark:text-qut-neutral-400 hover:bg-qut-blue-50 dark:hover:bg-qut-blue-900/30 hover:text-qut-blue-600 dark:hover:text-qut-blue-400'
              )}
              aria-pressed={filter === cat}
            >
              {cat === 'all' ? 'All Projects' : cat === 'featured' ? 'Featured' : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="card-base group relative overflow-hidden"
            >
              <div className="relative aspect-video overflow-hidden bg-qut-neutral-100 dark:bg-qut-neutral-800">
                {project.thumbnail ? (
                  <img
                    src={project.thumbnail}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-qut-neutral-400 dark:text-qut-neutral-500">
                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                )}
                <div className="absolute top-3 left-3 flex gap-1.5">
                  <span className={cn('tag', categoryColors[project.category] || 'tag')}>
                    {categoryIcons[project.category]}
                    {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
                  </span>
                  {project.featured && (
                    <span className="tag tag-orange flex items-center gap-1">
                      <Star className="w-3 h-3" aria-hidden="true" />
                      Featured
                    </span>
                  )}
                </div>
                {expandedProject === project.slug && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-4">
                    <div className="w-full text-white">
                      <h3 className="font-display font-semibold text-lg mb-1">{project.title}</h3>
                      <p className="text-sm opacity-90 mb-3">{project.subtitle}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tools?.slice(0, 4).map((tool) => (
                          <span key={tool} className="px-2 py-1 text-xs bg-white/20 backdrop-blur rounded text-white">{tool}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-display font-semibold text-qut-neutral-950 dark:text-white group-hover:text-qut-blue-600 dark:group-hover:text-qut-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-qut-neutral-600 dark:text-qut-neutral-400 text-sm mt-0.5">{project.subtitle}</p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setExpandedProject(expandedProject === project.slug ? null : project.slug)
                    }}
                    className="p-1.5 rounded-lg text-qut-neutral-500 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 hover:bg-qut-neutral-100 dark:hover:bg-qut-neutral-800 transition-colors"
                    aria-label={expandedProject === project.slug ? 'Collapse project details' : 'Expand project details'}
                  >
                    {expandedProject === project.slug ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                  </button>
                </div>

                <p className="text-qut-neutral-600 dark:text-qut-neutral-400 text-body-sm mb-4 line-clamp-3">{project.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-4" aria-label="Project tags">
                  {project.tags.slice(0, 6).map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                  {project.tags.length > 6 && (
                    <span className="tag text-qut-neutral-500 dark:text-qut-neutral-500">+{project.tags.length - 6}</span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-qut-neutral-500 dark:text-qut-neutral-500 mb-4">
                  {project.duration && (
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {project.duration}
                    </span>
                  )}
                  {project.teamSize && (
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" aria-hidden="true" />
                      Team of {project.teamSize}
                    </span>
                  )}
                  {project.role && (
                    <span className="flex items-center gap-1">
                      <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                      {project.role}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-qut-neutral-200 dark:border-qut-neutral-800">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary text-sm py-2 px-3 flex-1 sm:flex-none justify-center gap-1.5"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost text-sm py-2 px-3 flex-1 sm:flex-none justify-center gap-1.5"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Demo
                    </a>
                  )}
                  {project.report && (
                    <a
                      href={project.report}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost text-sm py-2 px-3 flex-1 sm:flex-none justify-center gap-1.5"
                    >
                      <FolderOpen className="w-4 h-4" />
                      Report
                    </a>
                  )}
                </div>
              </div>

              <AnimatePresence>
                {expandedProject === project.slug && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-5 pb-5 overflow-hidden"
                  >
                    <div className="space-y-5 pt-4 border-t border-qut-neutral-200 dark:border-qut-neutral-800">
                      {project.highlight && (
                        <div className="bg-qut-blue-50 dark:bg-qut-blue-900/30 border border-qut-blue-200 dark:border-qut-blue-800 rounded-lg p-4">
                          <h4 className="font-display font-semibold text-qut-blue-800 dark:text-qut-blue-200 mb-2 flex items-center gap-2">
                            <Star className="w-5 h-5" aria-hidden="true" />
                            Key Achievement
                          </h4>
                          <p className="text-qut-blue-700 dark:text-qut-blue-300 text-body-sm">{project.highlight}</p>
                        </div>
                      )}

                      {(project.challenge || project.solution) && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {project.challenge && (
                            <div className="bg-qut-neutral-100 dark:bg-qut-neutral-800 rounded-lg p-4">
                              <h4 className="font-display font-semibold text-qut-neutral-950 dark:text-white mb-2 flex items-center gap-2">
                                <Zap className="w-5 h-5 text-orange-500" aria-hidden="true" />
                                Challenge
                              </h4>
                              <p className="text-qut-neutral-600 dark:text-qut-neutral-400 text-body-sm">{project.challenge}</p>
                            </div>
                          )}
                          {project.solution && (
                            <div className="bg-qut-neutral-100 dark:bg-qut-neutral-800 rounded-lg p-4">
                              <h4 className="font-display font-semibold text-qut-neutral-950 dark:text-white mb-2 flex items-center gap-2">
                                <Wrench className="w-5 h-5 text-qut-green-500" aria-hidden="true" />
                                Solution
                              </h4>
                              <p className="text-qut-neutral-600 dark:text-qut-neutral-400 text-body-sm">{project.solution}</p>
                            </div>
                          )}
                        </div>
                      )}

                      {project.learnings && project.learnings.length > 0 && (
                        <div>
                          <h4 className="font-display font-semibold text-qut-neutral-950 dark:text-white mb-3 flex items-center gap-2">
                            <FolderOpen className="w-5 h-5 text-qut-blue-500" aria-hidden="true" />
                            Key Learnings
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {project.learnings.map((learning) => (
                              <span key={learning} className="tag tag-green">{learning}</span>
                            ))}
                          </div>
                        </div>
                      )}

                      {project.specs && Object.keys(project.specs).length > 0 && (
                        <div>
                          <h4 className="font-display font-semibold text-qut-neutral-950 dark:text-white mb-3 flex items-center gap-2">
                            <Wrench className="w-5 h-5 text-qut-green-500" aria-hidden="true" />
                            Specifications
                          </h4>
                          <dl className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                            {Object.entries(project.specs).map(([key, value]) => (
                              <div key={key} className="bg-qut-neutral-100 dark:bg-qut-neutral-800 rounded-lg p-3">
                                <dt className="font-mono text-xs text-qut-neutral-500 dark:text-qut-neutral-500 uppercase tracking-wider mb-1">{key}</dt>
                                <dd className="font-medium text-qut-neutral-950 dark:text-white">{value}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-qut-neutral-500 dark:text-qut-neutral-500">No projects found for this filter.</p>
          </motion.div>
        )}
      </div>
    </section>
  )
}