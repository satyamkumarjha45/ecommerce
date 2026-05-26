import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { m, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { cn } from '@/utils/cn'
import { fadeUp, staggerContainer, staggerItem } from '@/utils/animations'
import { testimonials } from '@/data/testimonials'
import TestimonialCard from './TestimonialCard'

export default function Testimonials() {
  const prefersReduced = useReducedMotion()

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    slidesToScroll: 1,
    breakpoints: {
      '(min-width: 768px)': { slidesToScroll: 1 },
    },
  })

  const [selectedIndex, setSelectedIndex] = useState(0)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(true)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
    onSelect()
    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
    }
  }, [emblaApi, onSelect])

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])
  const scrollTo  = useCallback((i) => emblaApi?.scrollTo(i), [emblaApi])

  return (
    <section
      id="testimonials"
      className="bg-brand-black py-section overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-20">

        {/* Section header */}
        <m.div
          variants={prefersReduced ? {} : fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col sm:flex-row sm:items-end
                     justify-between gap-6 mb-12"
        >
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase
                          text-brand-orange mb-2">
              The pack speaks
            </p>
            <h2 className="font-display text-brand-white
                           text-5xl lg:text-6xl leading-none">
              Reviews
            </h2>
          </div>

          {/* Prev / Next arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={scrollPrev}
              className={cn(
                'w-10 h-10 flex items-center justify-center',
                'border transition-colors duration-150',
                canScrollPrev
                  ? 'border-border-default text-brand-white hover:border-brand-orange hover:text-brand-orange'
                  : 'border-border-subtle text-text-muted cursor-not-allowed'
              )}
              aria-label="Previous testimonial"
            >
              <ArrowLeft size={16} strokeWidth={1.5} />
            </button>
            <button
              onClick={scrollNext}
              className={cn(
                'w-10 h-10 flex items-center justify-center',
                'border transition-colors duration-150',
                canScrollNext
                  ? 'border-border-default text-brand-white hover:border-brand-orange hover:text-brand-orange'
                  : 'border-border-subtle text-text-muted cursor-not-allowed'
              )}
              aria-label="Next testimonial"
            >
              <ArrowRight size={16} strokeWidth={1.5} />
            </button>
          </div>
        </m.div>

        {/* Embla carousel viewport */}
        <m.div
          variants={prefersReduced ? {} : fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          transition={{ delay: 0.15 }}
        >
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex gap-4 lg:gap-6">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="flex-none w-[85vw] sm:w-[60vw] lg:w-[calc(33.33%-1rem)]"
                >
                  <TestimonialCard testimonial={testimonial} />
                </div>
              ))}
            </div>
          </div>
        </m.div>

        {/* Dot navigation */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={cn(
                'transition-all duration-300',
                selectedIndex === i
                  ? 'w-6 h-1.5 bg-brand-orange'
                  : 'w-1.5 h-1.5 bg-border-strong hover:bg-text-muted'
              )}
            />
          ))}
        </div>

      </div>
    </section>
  )
}