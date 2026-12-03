'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Menu, X, Sun, Moon, Github, Linkedin, Mail } from 'lucide-react'
import { useTheme } from '@/components/providers/ThemeProvider'

const navItems = [
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#writing', label: 'Writing' },
  { href: '#contact', label: 'Contact' },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/90 dark:bg-qut-neutral-950/90 backdrop-blur-md border-b border-qut-neutral-200/50 dark:border-qut-neutral-800/50 shadow-sm'
          : 'bg-transparent'
      )}
      role="banner"
    >
      <nav className="container-custom" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link
            href="/"
            className="flex items-center gap-2 font-display font-bold text-xl text-qut-neutral-900 dark:text-white hover:opacity-80 transition-opacity"
            aria-label="Home"
          >
            <svg className="w-7 h-7 text-qut-blue-600 dark:text-qut-blue-400" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" />
              <path d="M16 8V24M8 16H24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="16" cy="16" r="5" fill="currentColor" />
            </svg>
            <span className="hidden sm:block">Oscar</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-qut-neutral-600 dark:text-qut-neutral-400 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-qut-blue-500 after:transition-all hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-qut-neutral-600 dark:text-qut-neutral-400 hover:bg-qut-neutral-100 dark:hover:bg-qut-neutral-800 transition-colors"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <div className="hidden lg:flex items-center gap-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-qut-neutral-500 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 transition-colors" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-qut-neutral-500 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:hello@example.com" className="text-qut-neutral-500 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 transition-colors" aria-label="Email">
                <Mail className="w-5 h-5" />
              </a>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-qut-neutral-600 dark:text-qut-neutral-400 hover:bg-qut-neutral-100 dark:hover:bg-qut-neutral-800 transition-colors"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden border-t border-qut-neutral-200 dark:border-qut-neutral-800 bg-white dark:bg-qut-neutral-950"
            >
              <div className="py-4 space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-3 text-base font-medium text-qut-neutral-600 dark:text-qut-neutral-400 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 hover:bg-qut-blue-50 dark:hover:bg-qut-blue-900/20 rounded-lg transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="flex items-center justify-center gap-4 pt-4 border-t border-qut-neutral-200 dark:border-qut-neutral-800">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-qut-neutral-500 hover:text-qut-blue-600 dark:hover:text-qut-blue-400" aria-label="GitHub">
                    <Github className="w-6 h-6" />
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-qut-neutral-500 hover:text-qut-blue-600 dark:hover:text-qut-blue-400" aria-label="LinkedIn">
                    <Linkedin className="w-6 h-6" />
                  </a>
                  <a href="mailto:oscar.engineering@qut.edu.au" className="text-qut-neutral-500 hover:text-qut-blue-600 dark:hover:text-qut-blue-400" aria-label="Email">
                    <Mail className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}