import Link from 'next/link'
import { ChevronLeft, Compass, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <svg className="w-32 h-32 mx-auto text-qut-blue-200 dark:text-qut-blue-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" strokeWidth="2" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
          </svg>
        </div>

        <h1 className="text-display-lg font-display font-bold tracking-tight text-qut-neutral-950 dark:text-white mb-4">
          404
        </h1>

        <h2 className="text-heading-md font-display font-semibold text-qut-neutral-700 dark:text-qut-neutral-300 mb-4">
          Page Not Found
        </h2>

        <p className="text-qut-neutral-600 dark:text-qut-neutral-400 mb-8 text-body-lg">
          The page you're looking for doesn't exist or has been moved.
          Maybe it was manufactured to a tighter tolerance than expected.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/" className="btn-primary gap-2">
            <Compass className="w-4 h-4" />
            Back to Home
          </Link>
          <Link href="#projects" className="btn-secondary gap-2">
            <Search className="w-4 h-4" />
            Browse Projects
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-qut-neutral-200 dark:border-qut-neutral-800">
          <p className="text-qut-neutral-500 dark:text-qut-neutral-500 text-sm">
            Tolerance stack-up error: ±∞mm.
            <br />
            <Link href="mailto:oscar.engineering@qut.edu.au" className="text-qut-blue-600 dark:text-qut-blue-400 hover:underline">
              Report a broken link
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}