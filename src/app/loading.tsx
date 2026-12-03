export default function Loading() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-qut-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-6" aria-hidden="true" />
        <p className="text-qut-neutral-600 dark:text-qut-neutral-400 font-mono text-sm">
          Calculating stress distribution...
        </p>
      </div>
    </main>
  )
}