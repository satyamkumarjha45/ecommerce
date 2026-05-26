import { cn } from '@/utils/cn'

const variants = {
  primary:  'bg-brand-orange text-brand-white hover:bg-brand-orange-light active:scale-95',
  ghost:    'border border-border-default text-brand-white hover:border-border-strong hover:bg-surface-elevated active:scale-95',
  danger:   'bg-brand-red text-brand-white hover:bg-brand-red-light active:scale-95',
  outline:  'border border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-brand-white active:scale-95',
}

const sizes = {
  sm: 'px-4 py-2 text-sm tracking-wider',
  md: 'px-6 py-3 text-base tracking-wider',
  lg: 'px-8 py-4 text-lg tracking-widest',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  disabled,
  ...props
}) {
  return (
    <button
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center font-body font-medium',
        'transition-all duration-150 rounded-sm',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-brand-black',
        'disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}