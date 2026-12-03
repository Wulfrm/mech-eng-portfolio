'use client'

import { SVGProps, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface InteractionIconProps extends SVGProps<SVGSVGElement> {
  variant?: 'default' | 'hover' | 'active'
  animated?: boolean
}

const iconStyles = 'w-5 h-5 transition-all duration-200 text-qut-blue-600 dark:text-qut-blue-400 hover:text-qut-blue-700 dark:hover:text-qut-blue-300'

export const RotateIcon = forwardRef<SVGSVGElement, InteractionIconProps>(
  ({ className, variant, animated = true, ...props }, ref) => (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(iconStyles, animated && 'hover:rotate-12 active:rotate-0 transition-transform duration-300', className)}
      {...props}
      aria-hidden="true"
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
      <path d="M21 3v5h-5" />
      <path d="M3 12a9 9 0 0 1 6.219-8.56" />
      <path d="M3 21v-5h5" />
    </svg>
  )
)
RotateIcon.displayName = 'RotateIcon'

export const PanIcon = forwardRef<SVGSVGElement, InteractionIconProps>(
  ({ className, animated = true, ...props }, ref) => (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(iconStyles, animated && 'hover:translate-x-1 hover:translate-y-1 active:translate-x-0 active:translate-y-0 transition-transform duration-300', className)}
      {...props}
      aria-hidden="true"
    >
      <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
      <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v10" />
      <path d="M10 10.5V19a2 2 0 0 0 2 2v0a2 2 0 0 0 2-2v0" />
      <path d="M18 14v4a2 2 0 0 1-2 2v0a2 2 0 0 1-2-2v-4" />
    </svg>
  )
)
PanIcon.displayName = 'PanIcon'

export const ZoomIcon = forwardRef<SVGSVGElement, InteractionIconProps>(
  ({ className, animated = true, ...props }, ref) => (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(iconStyles, animated && 'hover:scale-110 active:scale-90 transition-transform duration-300', className)}
      {...props}
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.3-4.3" />
      <path d="M8 11h6" />
      <path d="M11 8v6" />
    </svg>
  )
)
ZoomIcon.displayName = 'ZoomIcon'

export const ExplodeIcon = forwardRef<SVGSVGElement, InteractionIconProps>(
  ({ className, animated = true, ...props }, ref) => (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(iconStyles, animated && 'hover:[&_path]:translate-x-[2px] hover:[&_path]:translate-y-[2px] active:[&_path]:translate-x-0 active:[&_path]:translate-y-0 transition-transform duration-300', className)}
      {...props}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M10 10l-4-4" />
      <path d="M14 10l4-4" />
      <path d="M14 14l4 4" />
      <path d="M10 14l-4 4" />
    </svg>
  )
)
ExplodeIcon.displayName = 'ExplodeIcon'

export const SectionIcon = forwardRef<SVGSVGElement, InteractionIconProps>(
  ({ className, animated = true, ...props }, ref) => (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(iconStyles, animated && 'hover:[&_path:nth-child(2)]:translate-x-1 active:[&_path:nth-child(2)]:translate-x-0 transition-transform duration-300', className)}
      {...props}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 3v18" />
      <path d="M3 9h18" />
    </svg>
  )
)
SectionIcon.displayName = 'SectionIcon'

export const MeasureIcon = forwardRef<SVGSVGElement, InteractionIconProps>(
  ({ className, animated = true, ...props }, ref) => (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(iconStyles, animated && 'hover:[&_path:nth-child(2)]:scale-x-125 active:[&_path:nth-child(2)]:scale-x-100 transition-transform duration-300 transform-origin-center', className)}
      {...props}
      aria-hidden="true"
    >
      <path d="M3 3h18v18H3z" />
      <path d="M12 3v18" />
      <path d="M3 12h18" />
      <path d="M7 7l10 10" />
      <path d="M7 17l10-10" />
    </svg>
  )
)
MeasureIcon.displayName = 'MeasureIcon'

export const AnimateIcon = forwardRef<SVGSVGElement, InteractionIconProps>(
  ({ className, animated = true, ...props }, ref) => (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(iconStyles, animated && 'hover:[&_path]:animate-pulse active:[&_path]:animate-none transition-all duration-300', className)}
      {...props}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="2" />
      <path d="M8 12l3 3 5-5" />
      <circle cx="8" cy="12" r="1" />
      <circle cx="16" cy="12" r="1" />
    </svg>
  )
)
AnimateIcon.displayName = 'AnimateIcon'

export const WireframeIcon = forwardRef<SVGSVGElement, InteractionIconProps>(
  ({ className, animated = true, ...props }, ref) => (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(iconStyles, animated && 'hover:stroke-qut-green-500 dark:hover:stroke-qut-green-400 transition-colors duration-300', className)}
      {...props}
      aria-hidden="true"
    >
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  )
)
WireframeIcon.displayName = 'WireframeIcon'

export const StressIcon = forwardRef<SVGSVGElement, InteractionIconProps>(
  ({ className, animated = true, ...props }, ref) => (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(iconStyles, animated && 'hover:[&_path]:stroke-qut-blue-500 dark:hover:[&_path]:stroke-qut-blue-400 transition-colors duration-300', className)}
      {...props}
      aria-hidden="true"
    >
      <path d="M3 12h18" />
      <path d="M3 12c0-4 4-6 9-6s9 2 9 6" />
      <path d="M3 12c0 4 4 6 9 6s9-2 9-6" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
)
StressIcon.displayName = 'StressIcon'

export const InteractionIconGroup = ({
  icons,
  className,
}: {
  icons: Array<{
    icon: React.ReactNode
    label: string
    shortcut?: string
  }>
  className?: string
}) => (
  <div
    className={cn(
      'flex items-center gap-2 p-2 bg-white/80 dark:bg-qut-neutral-900/80 backdrop-blur-sm border border-qut-neutral-200/50 dark:border-qut-neutral-800/50 rounded-lg',
      className
    )}
    role="group"
    aria-label="Model interaction controls"
  >
    {icons.map(({ icon, label, shortcut }, index) => (
      <button
        key={index}
        className="relative group p-2 rounded-lg text-qut-neutral-600 dark:text-qut-neutral-400 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 hover:bg-qut-blue-50 dark:hover:bg-qut-blue-900/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-qut-blue-500"
        aria-label={label}
        type="button"
      >
        <span className="w-5 h-5">{icon}</span>
        {shortcut && (
          <span className="absolute -top-2 -right-2 hidden group-hover:block text-xs px-1.5 py-0.5 bg-qut-neutral-900 dark:bg-qut-neutral-100 text-white dark:text-qut-neutral-900 rounded whitespace-nowrap">
            {shortcut}
          </span>
        )}
      </button>
    ))}
  </div>
)