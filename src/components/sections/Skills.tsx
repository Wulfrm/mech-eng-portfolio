'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { CheckCircle, Circle, Award, BookOpen, Code2, Cpu, Wrench, Zap, Layers, Database, Terminal, GitBranch, Docker, Figma, FileText, Settings, Microscope, Factory, Truck, Shield } from 'lucide-react'

const skillCategories = [
  {
    id: 'cad',
    label: 'CAD & Design',
    icon: Layers,
    color: 'qut-blue',
    skills: [
      { name: 'SolidWorks', proficiency: 5, years: 4, certifications: ['CSWA', 'CSWP'], description: 'Advanced part/assembly modelling, drawings, simulation, PDM' },
      { name: 'Autodesk Fusion 360', proficiency: 4, years: 3, description: 'Parametric design, CAM, generative design, collaboration' },
      { name: 'AutoCAD', proficiency: 3, years: 2, description: '2D drafting, layout, annotation, DWG management' },
      { name: 'CATIA V5', proficiency: 3, years: 1, description: 'Surface design, assembly, kinematics (FSAE exposure)' },
      { name: 'Onshape', proficiency: 3, years: 1, description: 'Cloud-native CAD, version control, FeatureScript' },
      { name: 'GD&T (ASME Y14.5)', proficiency: 4, years: 3, certifications: [], description: 'Geometric dimensioning & tolerancing, stack-up analysis' },
    ]
  },
  {
    id: 'analysis',
    label: 'Simulation & Analysis',
    icon: Microscope,
    color: 'qut-green',
    skills: [
      { name: 'ANSYS Mechanical', proficiency: 4, years: 3, description: 'Static, modal, harmonic, transient, non-linear FEA' },
      { name: 'ANSYS Fluent', proficiency: 3, years: 2, description: 'CFD: turbulent flow, heat transfer, multiphase, adjoint optimization' },
      { name: 'MATLAB/Simulink', proficiency: 4, years: 4, description: 'Numerical computing, control systems, signal processing, Simscape' },
      { name: 'Python (NumPy/SciPy)', proficiency: 4, years: 3, description: 'Scientific computing, optimization, data analysis, automation' },
      { name: 'Abaqus', proficiency: 2, years: 1, description: 'Advanced non-linear FEA, composite damage modelling' },
      { name: 'COMSOL', proficiency: 2, years: 1, description: 'Multiphysics coupling, custom PDEs' },
    ]
  },
  {
    id: 'programming',
    label: 'Programming & Software',
    icon: Code2,
    color: 'orange',
    skills: [
      { name: 'Python', proficiency: 4, years: 4, description: 'Scientific computing, automation, ML, web (FastAPI), testing' },
      { name: 'C++', proficiency: 3, years: 2, description: 'Embedded, ROS2, performance-critical, modern C++17/20' },
      { name: 'C', proficiency: 3, years: 2, description: 'Embedded systems, microcontrollers, real-time' },
      { name: 'MATLAB', proficiency: 4, years: 4, description: 'Algorithm development, modelling, code generation' },
      { name: 'Git/GitHub', proficiency: 4, years: 4, description: 'Version control, CI/CD, actions, workflows, collaboration' },
      { name: 'Linux/Shell', proficiency: 3, years: 3, description: 'Bash scripting, system admin, Docker, HPC' },
      { name: 'LaTeX', proficiency: 4, years: 3, description: 'Technical documents, reports, papers, presentations (Beamer)' },
    ]
  },
  {
    id: 'manufacturing',
    label: 'Manufacturing & Prototyping',
    icon: Factory,
    color: 'purple',
    skills: [
      { name: 'CNC Milling (3/5-axis)', proficiency: 4, years: 3, description: 'CAM programming (Fusion 360), setup, operation, fixturing' },
      { name: 'CNC Turning', proficiency: 3, years: 2, description: 'Lathe operation, tooling, workholding' },
      { name: '3D Printing (FDM/SLA/SLS)', proficiency: 5, years: 4, description: 'Design for AM, slicing, materials, post-processing' },
      { name: 'TIG/MIG Welding', proficiency: 3, years: 2, description: '4130 chromoly, aluminium, stainless, fixture design' },
      { name: 'Composite Layup', proficiency: 3, years: 2, description: 'Carbon fibre, vacuum bagging, resin infusion, moulds' },
      { name: 'Sheet Metal & Fabrication', proficiency: 3, years: 2, description: 'Bending, laser cutting, waterjet, finishing' },
      { name: 'Metrology & Inspection', proficiency: 3, years: 2, description: 'CMM, hand tools, surface roughness, GD&T verification' },
    ]
  },
  {
    id: 'management',
    label: 'Engineering Management',
    icon: Settings,
    color: 'pink',
    skills: [
      { name: 'Project Planning', proficiency: 4, years: 3, description: 'Gantt, Agile/Scrum, risk registers, resource allocation' },
      { name: 'Technical Documentation', proficiency: 5, years: 4, description: 'Design reports, test procedures, BOMs, drawing packages' },
      { name: 'Design Reviews (PDR/CDR)', proficiency: 4, years: 3, description: 'Preparation, presentation, action item tracking' },
      { name: 'Budget & Procurement', proficiency: 3, years: 2, description: 'Cost estimation, vendor management, purchase orders' },
      { name: 'Team Leadership', proficiency: 4, years: 3, description: 'Cross-functional teams, mentoring, conflict resolution' },
      { name: 'Standards & Compliance', proficiency: 3, years: 2, description: 'ISO 9001, AS9100, FSAE rules, WHS' },
    ]
  },
  {
    id: 'certification',
    label: 'Certifications & Credentials',
    icon: Award,
    color: 'teal',
    skills: [
      { name: 'CSWA (SolidWorks Associate)', proficiency: 5, years: 0, certifications: ['Dassault Systèmes'], description: 'Certified SOLIDWORKS Associate' },
      { name: 'CSWP (SolidWorks Professional)', proficiency: 5, years: 0, certifications: ['Dassault Systèmes'], description: 'Certified SOLIDWORKS Professional' },
      { name: 'FEA Fundamentals (ANSYS)', proficiency: 4, years: 0, certifications: ['ANSYS'], description: 'Ansys Mechanical Getting Started' },
      { name: 'White Card (Construction)', proficiency: 3, years: 0, certifications: ['SafeWork NSW'], description: 'General construction induction' },
      { name: 'First Aid & CPR', proficiency: 3, years: 0, certifications: ['Red Cross'], description: 'HLTAID011 Provide First Aid' },
    ]
  },
] as const

type SkillCategory = typeof skillCategories[number]
type Skill = SkillCategory['skills'][number]

export function Skills() {
  const [activeCategory, setActiveCategory] = 0

  const getProficiencyColor = (level: number) => {
    if (level >= 5) return 'bg-qut-green-500'
    if (level >= 4) return 'bg-qut-blue-500'
    if (level >= 3) return 'bg-yellow-500'
    if (level >= 2) return 'bg-orange-500'
    return 'bg-red-500'
  }

  const getProficiencyLabel = (level: number) => {
    const labels = ['Novice', 'Beginner', 'Intermediate', 'Advanced', 'Expert', 'Master']
    return labels[level] || 'Unknown'
  }

  return (
    <section id="skills" className="section-padding bg-qut-neutral-50/50 dark:bg-qut-neutral-900/50" aria-labelledby="skills-heading">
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
              Technical Toolkit
            </span>
            <h2 id="skills-heading" className="text-display-lg font-display font-bold tracking-tight text-qut-neutral-950 dark:text-white mb-4">
              Skills & Tools
            </h2>
            <p className="text-body-lg text-qut-neutral-600 dark:text-qut-neutral-400">
              Proficiency rated 1–5 based on years of hands-on experience, project complexity, and certification.
              Click a category to explore details.
            </p>
          </header>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Skill categories">
          {skillCategories.map((category, index) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(index)}
              role="tab"
              aria-selected={activeCategory === index}
              aria-controls={`panel-${category.id}`}
              id={`tab-${category.id}`}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-full transition-all duration-200',
                activeCategory === index
                  ? `bg-${category.color}-600 text-white shadow-lg shadow-${category.color}-500/25`
                  : 'bg-white dark:bg-qut-neutral-800 text-qut-neutral-600 dark:text-qut-neutral-400 hover:bg-qut-neutral-100 dark:hover:bg-qut-neutral-700 border border-qut-neutral-200 dark:border-qut-neutral-700'
              )}
            >
              <category.icon className="w-4 h-4" aria-hidden="true" />
              {category.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            id={`panel-${skillCategories[activeCategory].id}`}
            role="tabpanel"
            aria-labelledby={`tab-${skillCategories[activeCategory].id}`}
            className="space-y-6"
          >
            {skillCategories[activeCategory].skills.map((skill, skillIndex) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: skillIndex * 0.05 }}
                className="card-base p-5 group relative overflow-hidden"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-display font-semibold text-qut-neutral-950 dark:text-white">{skill.name}</h3>
                      {skill.certifications && skill.certifications.length > 0 && (
                        <span className="tag tag-orange flex items-center gap-1">
                          <Award className="w-3 h-3" aria-hidden="true" />
                          {skill.certifications.join(', ')}
                        </span>
                      )}
                    </div>
                    {skill.years && skill.years > 0 && (
                      <p className="text-xs text-qut-neutral-500 dark:text-qut-neutral-500 flex items-center gap-1 mb-2">
                        <BookOpen className="w-3 h-3" aria-hidden="true" />
                        {skill.years} year{skill.years > 1 ? 's' : ''} experience
                      )}
                    )}
                    {skill.description && (
                      <p className="text-qut-neutral-600 dark:text-qut-neutral-400 text-body-sm">{skill.description}</p>
                    )}
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <div className="w-32 h-2 bg-qut-neutral-200 dark:bg-qut-neutral-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(skill.proficiency / 5) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 + skillIndex * 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className={cn('h-full rounded-full transition-all duration-1000', getProficiencyColor(skill.proficiency))}
                      />
                    </div>
                    <span className={cn('text-xs font-mono font-medium', `text-${skillCategories[activeCategory].color}-600 dark:text-${skillCategories[activeCategory].color}-400`)}>
                      {skill.proficiency}/5 — {getProficiencyLabel(skill.proficiency)}
                    </span>
                  </div>
                </div>

                <div className="absolute top-0 right-0 w-24 h-24 opacity-5 -translate-x-1/2 translate-y-1/2" aria-hidden="true">
                  <skillCategories[activeCategory].icon className="w-full h-full text-current" />
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: skillCategories[activeCategory].skills.length * 0.05 + 0.2 }}
              className="text-center pt-4"
            >
              <p className="text-qut-neutral-500 dark:text-qut-neutral-500 text-sm">
                Want to see a skill in action? Check the <a href="#projects" className="text-qut-blue-600 dark:text-qut-blue-400 hover:underline font-medium">Projects</a> section for real applications.
              </p>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16"
        >
          <h3 className="text-heading-md font-display font-semibold text-center text-qut-neutral-950 dark:text-white mb-8">
            Currently Learning
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'Rust', icon: Code2, reason: 'Systems programming, memory safety' },
              { name: 'ROS 2 Humble', icon: Cpu, reason: 'Robotics middleware, real-time control' },
              { name: 'NX CAD/CAM', icon: Layers, reason: 'Enterprise PLM, advanced manufacturing' },
              { name: 'Modelica/Dymola', icon: Database, reason: 'Multidomain system modelling' },
            ].map((item) => (
              <motion.div
                key={item.name}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                initial={{ opacity: 0, y: 20 }}
                className="card-base p-4 text-center group"
              >
                <div className="w-12 h-12 mx-auto mb-3 bg-qut-blue-100 dark:bg-qut-blue-900/30 rounded-xl flex items-center justify-center text-qut-blue-600 dark:text-qut-blue-400 group-hover:scale-110 transition-transform">
                  <item.icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h4 className="font-display font-semibold text-qut-neutral-950 dark:text-white mb-1">{item.name}</h4>
                <p className="text-qut-neutral-500 dark:text-qut-neutral-500 text-xs">{item.reason}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}