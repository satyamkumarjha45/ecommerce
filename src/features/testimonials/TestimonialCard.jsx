import { m } from 'framer-motion'
import { staggerItem } from '@/utils/animations'

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill={i < rating ? '#C2440F' : 'none'}
          stroke={i < rating ? '#C2440F' : '#404040'}
          strokeWidth="1"
        >
          <polygon points="6,1 7.8,4.2 11.5,4.6 8.9,7.1 9.6,10.8 6,9 2.4,10.8 3.1,7.1 0.5,4.6 4.2,4.2" />
        </svg>
      ))}
    </div>
  )
}

export default function TestimonialCard({ testimonial }) {
  return (
    <div
      className="flex flex-col gap-4 p-6 lg:p-8
                 bg-surface-card border border-border-subtle
                 h-full select-none"
    >
      {/* Top row — avatar + name + verified */}
      <div className="flex items-center gap-3">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-10 h-10 rounded-full object-cover bg-surface-elevated"
          loading="lazy"
        />
        <div className="flex flex-col gap-0.5">
          <span className="text-sm font-medium text-brand-white leading-none">
            {testimonial.name}
          </span>
          <span className="text-[10px] tracking-wider text-text-muted">
            {testimonial.handle}
          </span>
        </div>
        {testimonial.verified && (
          <span className="ml-auto text-[9px] tracking-widest uppercase
                           text-brand-orange border border-brand-orange/30
                           px-2 py-0.5">
            Verified
          </span>
        )}
      </div>

      {/* Star rating */}
      <StarRating rating={testimonial.rating} />

      {/* Review text */}
      <p className="text-text-secondary text-sm leading-relaxed flex-1">
        "{testimonial.text}"
      </p>

      {/* Product tag */}
      <p className="text-[10px] tracking-widest uppercase text-text-muted
                    border-t border-border-subtle pt-4">
        {testimonial.product}
      </p>
    </div>
  )
}