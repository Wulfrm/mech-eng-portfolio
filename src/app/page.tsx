import { Metadata } from 'next'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/hero/Hero'
import { Projects } from '@/components/sections/Projects'
import { Skills } from '@/components/sections/Skills'
import { ExperienceEducation } from '@/components/sections/ExperienceEducation'
import { Writing } from '@/components/sections/Writing'
import { Contact } from '@/components/sections/Contact'

export const metadata: Metadata = {
  title: 'Mechanical Engineering Portfolio',
  description: 'Mechanical Engineering student at QUT. Building things that move, simulate, and occasionally work on the first try.',
  openGraph: {
    title: 'Oscar — Mechanical Engineering Portfolio',
    description: 'Mechanical Engineering student at QUT. Building things that move, simulate, and occasionally work on the first try.',
    type: 'website',
  },
}

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main className="flex-1" id="main-content">
        <Hero />
        <Projects />
        <Skills />
        <ExperienceEducation />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  )
}