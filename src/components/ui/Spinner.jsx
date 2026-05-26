import { cn } from '@/utils/cn'

export function Spinner({ size = 'md', className }) {
  const sizes = {
    sm: 'w-3 h-3 border',
    md: 'w-5 h-5 border-2',
    lg: 'w-8 h-8 border-2',
  }

  return (
    <span
      className={cn(
        'inline-block rounded-full animate-spin',
        'border-brand-white/20 border-t-brand-white',
        sizes[size],
        className
      )}
      role="status"
      aria-label="Loading"
    />
  )
}