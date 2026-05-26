import { cn } from '@/utils/cn'

export function Tag({ children, active = false, className, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1',
        'text-xs tracking-widest uppercase font-medium',
        'border transition-colors duration-150 cursor-default',
        active
          ? 'border-brand-orange text-brand-orange bg-brand-orange/10'
          : 'border-border-default text-text-secondary hover:border-border-strong hover:text-text-primary',
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}