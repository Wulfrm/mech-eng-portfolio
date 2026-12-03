'use client'

import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  iconLeft?: React.ReactNode
  iconRight?: React.ReactNode
  fullWidth?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      loading = false,
      iconLeft,
      iconRight,
      fullWidth = false,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'

    const variants = {
      primary: 'bg-qut-blue-600 text-white hover:bg-qut-blue-700 focus:ring-qut-blue-500 dark:focus:ring-offset-qut-neutral-950 shadow-sm hover:shadow-lg hover:shadow-qut-blue-500/25',
      secondary: 'bg-transparent border-2 border-qut-blue-600 text-qut-blue-600 hover:bg-qut-blue-50 dark:hover:bg-qut-blue-900/20 focus:ring-qut-blue-500 dark:focus:ring-offset-qut-neutral-950',
      ghost: 'text-qut-neutral-600 dark:text-qut-neutral-400 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 hover:bg-qut-neutral-100 dark:hover:bg-qut-neutral-800 focus:ring-qut-neutral-400 dark:focus:ring-offset-qut-neutral-950',
      outline: 'border-2 border-qut-neutral-300 dark:border-qut-neutral-700 text-qut-neutral-700 dark:text-qut-neutral-300 hover:border-qut-blue-500 hover:text-qut-blue-600 dark:hover:text-qut-blue-400 focus:ring-qut-blue-500 dark:focus:ring-offset-qut-neutral-950',
    }

    const sizes = {
      sm: 'px-3 py-1.5 text-sm gap-1.5',
      md: 'px-5 py-2.5 text-base gap-2',
      lg: 'px-7 py-3.5 text-lg gap-2.5',
    }

    const width = fullWidth ? 'w-full' : ''

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], width, className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        ) : iconLeft ? (
          <span aria-hidden="true">{iconLeft}</span>
        ) : null}
        {children}
        {!loading && iconRight && <span aria-hidden="true">{iconRight}</span>}
      </button>
    )
  }
)

Button.displayName = 'Button'