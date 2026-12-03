'use client'

import { motion } from 'framer-motion'
import { cn, formatDate, formatDateShort } from '@/lib/utils'
import { Briefcase, GraduationCap, Building2, Award, MapPin, Calendar, ExternalLink, ChevronRight } from 'lucide-react'

interface TimelineItem {
  id: string
  type: 'experience' | 'education'
  title: string
  organization: string
  location?: string
  startDate: string
  endDate?: string
  current?: boolean
  description: string
  highlights?: string[]
  skills?: string[]
  logo?: string
  website?: string
  // Education specific
  degree?: string
  field?: string
  gpa?: string
}

const timelineData: TimelineItem[] = [
  {
    id: 'qut-beng',
    type: 'education',
    title: 'Bachelor of Engineering (Honours) — Mechanical',
    organization: 'Queensland University of Technology (QUT)',
    location: 'Brisbane, QLD',
    startDate: '2021-02-01',
    endDate: '2025-06-01',
    degree: 'BEng (Hons)',
    field: 'Mechanical Engineering',
    gpa: '6.2/7.0',
    description: 'Comprehensive mechanical engineering program with focus on design, analysis, and manufacturing. Major project: 6-DOF Robotic Arm (Capstone).',
    highlights: [
      'Dean\'s List (2022, 2023, 2024)',
      'QUT Excellence Scholarship recipient',
      'Capstone: 6-DOF Robotic Arm — 0.1mm repeatability',
      'Relevant coursework: Machine Design, FEA, CFD, Control Systems, Manufacturing, Robotics, Thermodynamics',
      'Student representative: Mechanical Engineering Student Society (MESS)',
    ],
    skills: ['SolidWorks', 'ANSYS', 'MATLAB', 'Python', 'C++', 'GD&T', 'Control Theory', 'Manufacturing'],
    logo: '/logos/qut.svg',
    website: 'https://qut.edu.au',
  },
  {
    id: 'qut-motorsport',
    type: 'experience',
    title: 'Chassis Technical Lead',
    organization: 'QUT Motorsport (Formula SAE)',
    location: 'Brisbane, QLD',
    startDate: '2022-03-01',
    endDate: '2024-02-01',
    current: false,
    description: 'Led 8-person chassis sub-team for Formula SAE Australasia competition. Responsible for spaceframe design, FEA validation, manufacturing, and rules compliance.',
    highlights: [
      'Achieved 3200 Nm/° torsional stiffness — top 3 in Australasia',
      'Reduced chassis weight by 15% vs. previous year via topology optimization',
      'Managed $12k budget and 6-month manufacturing timeline',
      'Coordinated with suspension, aero, and powertrain leads for integration',
      'Authored 200+ page design report and presented at design judging',
    ],
    skills: ['SolidWorks', 'ANSYS', 'GD&T', 'TIG Welding', 'Composite Layup', 'Project Management', 'FSAE Rules'],
    logo: '/logos/qut-motorsport.svg',
    website: 'https://qutmotorsport.com',
  },
  {
    id: 'internship-boeing',
    type: 'experience',
    title: 'Mechanical Engineering Intern',
    organization: 'Boeing Defence Australia',
    location: 'Brisbane, QLD',
    startDate: '2023-11-01',
    endDate: '2024-02-01',
    current: false,
    description: 'Summer internship in Structures & Materials group. Supported F-18 and Wedgetail sustainment programs with structural analysis and repair design.',
    highlights: [
      'Performed FEA on F-18 wing repair doubler — validated 2.8x safety factor',
      'Designed composite repair scheme for radome damage — approved for fleet use',
      'Automated report generation with Python — reduced documentation time by 60%',
      'Collaborated with stress engineers, materials scientists, and QA inspectors',
      'Exposure to AS9100 quality system and defence documentation standards',
    ],
    skills: ['ANSYS', 'Python', 'Composite Analysis', 'NX', 'AS9100', 'Technical Writing'],
    logo: '/logos/boeing.svg',
    website: 'https://boeing.com.au',
  },
  {
    id: 'internship-aurizon',
    type: 'experience',
    title: 'Mechanical Engineering Intern',
    organization: 'Aurizon',
    location: 'Brisbane, QLD',
    startDate: '2022-11-01',
    endDate: '2023-02-01',
    current: false,
    description: 'Vacation program in Rollingstock Engineering. Condition monitoring, maintenance optimization, and fleet reliability for heavy haul locomotives.',
    highlights: [
      'Developed vibration analysis workflow for traction motor bearing health',
      'Analyzed 18 months of fleet data — identified 3 premature failure modes',
      'Created MATLAB dashboard for maintenance planners — adopted fleet-wide',
      'Site visits to maintenance depots — hands-on inspection experience',
      'Presented findings to senior engineering management',
    ],
    skills: ['MATLAB', 'Signal Processing', 'Vibration Analysis', 'Reliability Engineering', 'Data Visualization', 'Presentation'],
    logo: '/logos/aurizon.svg',
    website: 'https://aurizon.com.au',
  },
  {
    id: 'research-cnc',
    type: 'experience',
    title: 'Undergraduate Research Assistant',
    organization: 'QUT Centre for Robotics',
    location: 'Brisbane, QLD',
    startDate: '2022-07-01',
    endDate: '2023-06-01',
    current: false,
    description: 'Research on 5-axis CNC toolpath optimization using genetic algorithms. Supervised by Prof. Jonathan Roberts.',
    highlights: [
      'Developed NSGA-II based multi-objective optimizer in Python',
      'Achieved 23% average machining time reduction vs. commercial CAM',
      'Published at IEEE CASE 2023 conference',
      'Open-sourced optimization framework on GitHub (200+ stars)',
    ],
    skills: ['Python', 'Genetic Algorithms', 'OpenCASCADE', 'G-Code', 'CNC', 'Research'],
    logo: '/logos/qut-robotics.svg',
    website: 'https://research.qut.edu.au/robotics',
  },
  {
    id: 'qut-diploma',
    type: 'education',
    title: 'Diploma of Engineering',
    organization: 'QUT College',
    location: 'Brisbane, QLD',
    startDate: '2020-02-01',
    endDate: '2021-01-01',
    degree: 'Diploma',
    field: 'Engineering',
    gpa: '6.5/7.0',
    description: 'Accelerated pathway program covering first-year engineering fundamentals. Guaranteed entry to BEng (Hons) Mechanical.',
    highlights: [
      'Graduated with distinction',
      'Mathematics, Physics, Chemistry, Engineering Design',
      'Introduction to MATLAB and C programming',
    ],
    skills: ['MATLAB', 'C', 'Engineering Mathematics', 'Technical Drawing'],
    logo: '/logos/qut-college.svg',
    website: 'https://qutcollege.qut.edu.au',
  },
]

const sortTimeline = (items: TimelineItem[]) => {
  return [...items].sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())
}

export function ExperienceEducation() {
  const sortedData = sortTimeline(timelineData)
  const experiences = sortedData.filter(d => d.type === 'experience')
  const education = sortedData.filter(d => d.type === 'education')

  return (
    <>
      <section id="experience" className="section-padding" aria-labelledby="experience-heading">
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
                Professional Experience
              </span>
              <h2 id="experience-heading" className="text-display-lg font-display font-bold tracking-tight text-qut-neutral-950 dark:text-white mb-4">
                Experience
              </h2>
              <p className="text-body-lg text-qut-neutral-600 dark:text-qut-neutral-400">
                Internships, research, and leadership roles where I applied engineering theory to real-world problems.
              </p>
            </header>
          </motion.div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-qut-blue-500 via-qut-green-500 to-qut-blue-500" aria-hidden="true" />
            <div className="space-y-10">
              {experiences.map((item, index) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative pl-16"
                >
                  <div className="absolute left-0 top-1 w-3 h-3 bg-qut-blue-600 rounded-full border-4 border-white dark:border-qut-neutral-950 shadow-lg shadow-qut-blue-500/30 z-10" aria-hidden="true" />
                  <div className="absolute left-3 top-4 w-1.5 h-1.5 bg-qut-green-500 rounded-full" aria-hidden="true" />

                  <div className="card-base p-6 group">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-display font-semibold text-qut-neutral-950 dark:text-white">{item.title}</h3>
                          {item.current && (
                            <span className="tag tag-green text-xs">Current</span>
                          )}
                        </div>
                        <p className="text-qut-blue-600 dark:text-qut-blue-400 font-medium">{item.organization}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {item.website && (
                          <a href={item.website} target="_blank" rel="noopener noreferrer" className="btn-ghost p-2" aria-label={`Visit ${item.organization} website`}>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-qut-neutral-500 dark:text-qut-neutral-500 mb-4">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        {item.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        {formatDateShort(item.startDate)} — {item.current ? 'Present' : formatDateShort(item.endDate!)}
                      </span>
                    </div>

                    <p className="text-qut-neutral-600 dark:text-qut-neutral-400 text-body-sm mb-4">{item.description}</p>

                    {item.highlights && item.highlights.length > 0 && (
                      <ul className="space-y-2 mb-4" role="list">
                        {item.highlights.map((highlight, hi) => (
                          <motion.li
                            key={hi}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 + hi * 0.05 }}
                            className="flex items-start gap-2 text-qut-neutral-700 dark:text-qut-neutral-300 text-body-sm"
                          >
                            <ChevronRight className="w-4 h-4 text-qut-green-500 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{highlight}</span>
                          </motion.li>
                        ))}
                      </ul>
                    )}

                    {item.skills && item.skills.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-3 border-t border-qut-neutral-200 dark:border-qut-neutral-800">
                        {item.skills.slice(0, 8).map((skill) => (
                          <span key={skill} className="tag tag-blue">{skill}</span>
                        ))}
                        {item.skills.length > 8 && (
                          <span className="tag text-qut-neutral-500 dark:text-qut-neutral-500">+{item.skills.length - 8} more</span>
                        )}
                      </div>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="education" className="section-padding bg-qut-neutral-50/50 dark:bg-qut-neutral-900/50" aria-labelledby="education-heading">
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
                Academic Background
              </span>
              <h2 id="education-heading" className="text-display-lg font-display font-bold tracking-tight text-qut-neutral-950 dark:text-white mb-4">
                Education
              </h2>
              <p className="text-body-lg text-qut-neutral-600 dark:text-qut-neutral-400">
                Formal education and academic achievements at QUT.
              </p>
            </header>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {education.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card-base p-6 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 opacity-5 -translate-x-1/2 translate-y-1/2" aria-hidden="true">
                  <GraduationCap className="w-full h-full text-current" />
                </div>

                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-qut-blue-100 dark:bg-qut-blue-900/30 flex items-center justify-center text-qut-blue-600 dark:text-qut-blue-400 shrink-0 group-hover:scale-105 transition-transform">
                    <GraduationCap className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold text-qut-neutral-950 dark:text-white">{item.title}</h3>
                    <p className="text-qut-blue-600 dark:text-qut-blue-400 font-medium mt-0.5">{item.organization}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm text-qut-neutral-500 dark:text-qut-neutral-500 mb-4">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    {item.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    {formatDateShort(item.startDate)} — {formatDateShort(item.endDate!)}
                  </span>
                  {item.gpa && (
                    <span className="flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      GPA: {item.gpa}
                    </span>
                  )}
                </div>

                <p className="text-qut-neutral-600 dark:text-qut-neutral-400 text-body-sm mb-4">{item.description}</p>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="space-y-2 mb-4" role="list">
                    {item.highlights.map((highlight, hi) => (
                      <li key={hi} className="flex items-start gap-2 text-qut-neutral-700 dark:text-qut-neutral-300 text-body-sm">
                        <ChevronRight className="w-4 h-4 text-qut-green-500 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {item.skills && item.skills.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-qut-neutral-200 dark:border-qut-neutral-800">
                    {item.skills.map((skill) => (
                      <span key={skill} className="tag tag-green">{skill}</span>
                    ))}
                  </div>
                )}

                {item.website && (
                  <a href={item.website} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm mt-4 flex items-center gap-1.5">
                    <ExternalLink className="w-4 h-4" />
                    View Institution
                  </a>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}