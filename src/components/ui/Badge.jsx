import { cn } from '@/utils/cn'

const variants = {
  NEW:      'bg-brand-orange text-brand-white',
  SALE:     'bg-brand-red text-brand-white',
  'SOLD OUT': 'bg-surface-elevated text-text-muted border border-border-default',
}

export function Badge({ label, className }) {
  if (!label) return null

  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5',
        'text-xs font-medium tracking-widest uppercase',
        variants[label] ?? 'bg-surface-elevated text-text-secondary',
        className
      )}
    >
      {label}
    </span>
  )
}