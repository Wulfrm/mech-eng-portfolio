'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Mail, Github, Linkedin, MapPin, Phone, FileText, Download, ExternalLink, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function Contact() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('submitting')

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))

    // In production, this would call an API endpoint
    // const response = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })

    setFormState('success')
    setFormData({ name: '', email: '', subject: '', message: '' })

    setTimeout(() => setFormState('idle'), 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'oscar.engineering@qut.edu.au',
      href: 'mailto:oscar.engineering@qut.edu.au',
      description: 'Best for project inquiries & opportunities',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/oscar-engineering',
      href: 'https://linkedin.com/in/oscar-engineering',
      description: 'Professional network & messages',
      external: true,
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/oscar-engineering',
      href: 'https://github.com/oscar-engineering',
      description: 'Code, projects & contributions',
      external: true,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Brisbane, QLD, Australia',
      description: 'Open to relocation for the right role',
    },
  ]

  return (
    <section id="contact" className="section-padding bg-qut-neutral-50/50 dark:bg-qut-neutral-900/50" aria-labelledby="contact-heading">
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
              Get In Touch
            </span>
            <h2 id="contact-heading" className="text-display-lg font-display font-bold tracking-tight text-qut-neutral-950 dark:text-white mb-4">
              Let's Build Something
            </h2>
            <p className="text-body-lg text-qut-neutral-600 dark:text-qut-neutral-400">
              Currently seeking graduate mechanical engineering roles for 2025. Open to internships, research collaborations, and interesting problems.
            </p>
          </header>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="card-base p-6">
              <h3 className="font-display font-semibold text-qut-neutral-950 dark:text-white mb-6">Connect</h3>
              <div className="space-y-4">
                {contactMethods.map((method) => (
                  <a
                    key={method.label}
                    href={method.href}
                    target={method.external ? '_blank' : undefined}
                    rel={method.external ? 'noopener noreferrer' : undefined}
                    className="flex items-start gap-4 p-4 rounded-lg bg-qut-neutral-100/50 dark:bg-qut-neutral-800/50 border border-qut-neutral-200/50 dark:border-qut-neutral-800/50 hover:border-qut-blue-300/50 dark:hover:border-qut-blue-700/50 transition-all duration-200 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-qut-blue-100 dark:bg-qut-blue-900/30 flex items-center justify-center text-qut-blue-600 dark:text-qut-blue-400 group-hover:scale-110 transition-transform shrink-0">
                      <method.icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-qut-neutral-950 dark:text-white">{method.label}</span>
                        {method.external && <ExternalLink className="w-3.5 h-3.5 text-qut-neutral-400" aria-hidden="true" />}
                      </div>
                      <p className="text-qut-blue-600 dark:text-qut-blue-400 font-mono text-sm truncate">{method.value}</p>
                      <p className="text-qut-neutral-500 dark:text-qut-neutral-500 text-xs mt-0.5">{method.description}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="card-base p-6">
              <h3 className="font-display font-semibold text-qut-neutral-950 dark:text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <a
                  href="/resume.pdf"
                  download="Oscar_Mechanical_Engineering_Resume.pdf"
                  className="btn-secondary w-full justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download Resume (PDF)
                </a>
                <a
                  href="https://calendly.com/oscar-engineering"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost w-full justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Schedule a Chat
                </a>
              </div>
            </div>

            <div className="card-base p-6">
              <h3 className="font-display font-semibold text-qut-neutral-950 dark:text-white mb-4">Availability</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 p-3 bg-qut-green-50 dark:bg-qut-green-900/30 border border-qut-green-200 dark:border-qut-green-800 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-qut-green-600 dark:text-qut-green-400 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-qut-green-800 dark:text-qut-green-200">Available for Graduate Roles</p>
                    <p className="text-qut-green-700 dark:text-qut-green-300">Starting Feb 2025</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-qut-blue-50 dark:bg-qut-blue-900/30 border border-qut-blue-200 dark:border-qut-blue-800 rounded-lg">
                  <FileText className="w-5 h-5 text-qut-blue-600 dark:text-qut-blue-400 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-qut-blue-800 dark:text-qut-blue-200">Open to Internships</p>
                    <p className="text-qut-blue-700 dark:text-qut-blue-300">Summer 2024/25</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-qut-neutral-100 dark:bg-qut-neutral-800 border border-qut-neutral-200 dark:border-qut-neutral-700 rounded-lg">
                  <MapPin className="w-5 h-5 text-qut-neutral-500 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-qut-neutral-700 dark:text-qut-neutral-300">Location Flexibility</p>
                    <p className="text-qut-neutral-600 dark:text-qut-neutral-400">Brisbane preferred, open to relocation</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <form onSubmit={handleSubmit} className="card-base p-6 lg:p-8 space-y-6" noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-qut-neutral-700 dark:text-qut-neutral-300 mb-2">
                    Name <span className="text-qut-blue-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    disabled={formState === 'submitting'}
                    className="w-full px-4 py-3 bg-white dark:bg-qut-neutral-900 border border-qut-neutral-300 dark:border-qut-neutral-700 rounded-lg text-qut-neutral-950 dark:text-white placeholder-qut-neutral-400 dark:placeholder-qut-neutral-500 focus:outline-none focus:ring-2 focus:ring-qut-blue-500 focus:border-transparent transition-all"
                    placeholder="Oscar Smith"
                    aria-required="true"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-qut-neutral-700 dark:text-qut-neutral-300 mb-2">
                    Email <span className="text-qut-blue-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    disabled={formState === 'submitting'}
                    className="w-full px-4 py-3 bg-white dark:bg-qut-neutral-900 border border-qut-neutral-300 dark:border-qut-neutral-700 rounded-lg text-qut-neutral-950 dark:text-white placeholder-qut-neutral-400 dark:placeholder-qut-neutral-500 focus:outline-none focus:ring-2 focus:ring-qut-blue-500 focus:border-transparent transition-all"
                    placeholder="oscar@qut.edu.au"
                    aria-required="true"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-qut-neutral-700 dark:text-qut-neutral-300 mb-2">
                  Subject <span className="text-qut-blue-500" aria-hidden="true">*</span>
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  disabled={formState === 'submitting'}
                  className="w-full px-4 py-3 bg-white dark:bg-qut-neutral-900 border border-qut-neutral-300 dark:border-qut-neutral-700 rounded-lg text-qut-neutral-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-qut-blue-500 focus:border-transparent transition-all appearance-none bg-no-repeat bg-right pr-10"
                  aria-required="true"
                >
                  <option value="">Select a topic</option>
                  <option value="graduate-role">Graduate Role Inquiry</option>
                  <option value="internship">Internship Opportunity</option>
                  <option value="collaboration">Research Collaboration</option>
                  <option value="project">Project Discussion</option>
                  <option value="speaking">Speaking/Workshop Request</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-qut-neutral-700 dark:text-qut-neutral-300 mb-2">
                  Message <span className="text-qut-blue-500" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  disabled={formState === 'submitting'}
                  className="w-full px-4 py-3 bg-white dark:bg-qut-neutral-900 border border-qut-neutral-300 dark:border-qut-neutral-700 rounded-lg text-qut-neutral-950 dark:text-white placeholder-qut-neutral-400 dark:placeholder-qut-neutral-500 focus:outline-none focus:ring-2 focus:ring-qut-blue-500 focus:border-transparent transition-all resize-y min-h-[150px]"
                  placeholder="Tell me about the role, project, or idea you have in mind..."
                  aria-required="true"
                />
              </div>

              <div className="flex items-center gap-4">
                <Button
                  type="submit"
                  size="lg"
                  loading={formState === 'submitting'}
                  iconRight={formState !== 'submitting' ? <Send className="w-4 h-4" /> : null}
                  disabled={formState === 'submitting'}
                >
                  {formState === 'submitting' ? 'Sending...' : 'Send Message'}
                </Button>

                {formState === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-2 text-qut-green-600 dark:text-qut-green-400"
                  >
                    <CheckCircle className="w-5 h-5" aria-hidden="true" />
                    <span className="font-medium">Message sent! I'll get back to you soon.</span>
                  </motion.div>
                )}

                {formState === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-2 text-red-600 dark:text-red-400"
                  >
                    <AlertCircle className="w-5 h-5" aria-hidden="true" />
                    <span className="font-medium">Something went wrong. Please try again or email directly.</span>
                  </motion.div>
                )}
              </div>

              <p className="text-xs text-qut-neutral-500 dark:text-qut-neutral-500 text-center">
                By submitting this form, you agree to your data being processed in accordance with my{' '}
                <a href="/privacy" className="text-qut-blue-600 dark:text-qut-blue-400 hover:underline">Privacy Policy</a>.
                No spam, ever.
              </p>
            </form>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-qut-neutral-500 dark:text-qut-neutral-500 text-sm">
            Prefer email directly? <a href="mailto:oscar.engineering@qut.edu.au" className="text-qut-blue-600 dark:text-qut-blue-400 hover:underline font-medium">oscar.engineering@qut.edu.au</a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}