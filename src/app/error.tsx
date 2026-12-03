'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { ChevronLeft, RefreshCw, AlertTriangle } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Application error:', error)
  }, [error])

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 mx-auto mb-6 bg-qut-blue-100 dark:bg-qut-blue-900/30 rounded-full flex items-center justify-center">
          <AlertTriangle className="w-8 h-8 text-qut-blue-600 dark:text-qut-blue-400" aria-hidden="true" />
        </div>

        <h1 className="text-display-lg font-display font-bold tracking-tight text-qut-neutral-950 dark:text-white mb-4">
          Something Went Wrong
        </h1>

        <p className="text-qut-neutral-600 dark:text-qut-neutral-400 mb-8 text-body-lg">
          An unexpected error occurred. This shouldn't happen — like a simulation that diverged at 99%.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <button
            onClick={reset}
            className="btn-primary gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
          <Link href="/" className="btn-secondary gap-2">
            <ChevronLeft className="w-4 h-4" />
            Go Home
          </Link>
        </div>

        <details className="text-left mb-8">
          <summary className="cursor-pointer text-qut-neutral-500 dark:text-qut-neutral-500 text-sm font-mono hover:text-qut-blue-600 dark:hover:text-qut-blue-400">
            Error Details (for debugging)
          </summary>
          <pre className="mt-3 p-4 bg-qut-neutral-100 dark:bg-qut-neutral-900 rounded-lg text-xs text-qut-neutral-700 dark:text-qut-neutral-300 overflow-auto max-h-40">
            {error.message}
            {error.digest && `\nDigest: ${error.digest}`}
          </pre>
        </details>

        <p className="text-qut-neutral-500 dark:text-qut-neutral-500 text-sm">
          If this persists, <a href="mailto:oscar.engineering@qut.edu.au" className="text-qut-blue-600 dark:text-qut-blue-400 hover:underline">email me</a> with the error digest above.
        </p>
      </div>
    </main>
  )
}