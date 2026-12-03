import Link from 'next/link'
import { Github, Linkedin, Mail, ExternalLink, Heart, Code2, Cpu } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-qut-neutral-200 dark:border-qut-neutral-800 bg-white/50 dark:bg-qut-neutral-950/50" role="contentinfo">
      <div className="container-custom py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <div>
            <Link href="/" className="flex items-center gap-2 font-display font-bold text-xl text-qut-neutral-900 dark:text-white mb-4">
              <svg className="w-7 h-7 text-qut-blue-600 dark:text-qut-blue-400" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" />
                <path d="M16 8V24M8 16H24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <circle cx="16" cy="16" r="5" fill="currentColor" />
              </svg>
              <span>Oscar</span>
            </Link>
            <p className="text-qut-neutral-600 dark:text-qut-neutral-400 text-body-sm max-w-xs mb-6">
              Mechanical Engineering student at QUT. Building things that move, simulate, and occasionally work on the first try.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-qut-neutral-500 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 transition-colors" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-qut-neutral-500 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:oscar.engineering@qut.edu.au" className="text-qut-neutral-500 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 transition-colors" aria-label="Email">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display font-semibold text-qut-neutral-900 dark:text-white mb-4">Quick Links</h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {[
                  { href: '#projects', label: 'Projects' },
                  { href: '#skills', label: 'Skills & Tools' },
                  { href: '#experience', label: 'Experience' },
                  { href: '#education', label: 'Education' },
                  { href: '#writing', label: 'Technical Writing' },
                  { href: '#contact', label: 'Contact' },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-qut-neutral-600 dark:text-qut-neutral-400 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 transition-colors text-body-sm"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="font-display font-semibold text-qut-neutral-900 dark:text-white mb-4">Engineering Focus</h3>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'SolidWorks', icon: Cpu },
                { label: 'ANSYS', icon: Cpu },
                { label: 'MATLAB', icon: Code2 },
                { label: 'Python', icon: Code2 },
                { label: 'GD&T', icon: Cpu },
                { label: 'FEA/CFD', icon: Cpu },
                { label: 'Manufacturing', icon: Heart },
                { label: 'Design', icon: Heart },
              ].map((item) => (
                <span key={item.label} className="tag tag-blue flex items-center gap-1.5">
                  <item.icon className="w-3 h-3" aria-hidden="true" />
                  {item.label}
                </span>
              ))}
            </div>
            <p className="mt-6 text-qut-neutral-500 dark:text-qut-neutral-500 text-xs text-center">
              Built with Next.js, TypeScript, Tailwind, and a concerning amount of caffeine ☕
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-qut-neutral-200 dark:border-qut-neutral-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-qut-neutral-500 dark:text-qut-neutral-500 text-sm">
            © {currentYear} Oscar. All rights reserved.
          </p>
          <p className="text-qut-neutral-500 dark:text-qut-neutral-500 text-sm flex items-center gap-2">
            <Heart className="w-4 h-4 text-qut-blue-500" aria-hidden="true" />
            Made with curiosity
            <ExternalLink className="w-3 h-3 ml-1" aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  )
}