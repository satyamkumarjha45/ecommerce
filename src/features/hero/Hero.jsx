import { useState, useEffect, useCallback, useRef } from 'react'
import { m, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowLeft, ArrowDown } from 'lucide-react'
import { cn } from '@/utils/cn'

const slides = [
  {
    id: 1,
    image: '/look1.webp',
    eyebrow: 'New collection',
    headlineTop: 'WILD',
    headlineBottom: 'DOGS',
    sub: 'Aggressive streetwear for those who run in packs.',
    sub2: 'Limited drops. No restocks.',
    cta: 'Shop the drop',
    ctaHref: '#products',
    accent: 'Pack mentality. Premium quality.',
    code: 'WD-SS25-001',
  },
  {
    id: 2,
    image: '/hoodie-1.webp',
    eyebrow: 'Featured piece',
    headlineTop: 'PACK',
    headlineBottom: 'HOODIE',
    sub: 'French terry 320gsm. Dropped shoulders.',
    sub2: 'Built to last the season.',
    cta: 'Shop hoodies',
    ctaHref: '#products',
    accent: '320gsm. No compromise.',
    code: 'WD-SS25-002',
  },
  {
    id: 3,
    image: '/bomber-1.webp',
    eyebrow: 'Limited drop',
    headlineTop: 'TERRITORY',
    headlineBottom: 'BOMBER',
    sub: 'Satin shell. Embroidered wolf crest.',
    sub2: 'One run only.',
    cta: 'Shop jackets',
    ctaHref: '#products',
    accent: 'One run. No restock.',
    code: 'WD-SS25-003',
  },
]

const AUTOPLAY_INTERVAL = 6000

const imageVariants = {
  enter: (dir) => ({
    clipPath: dir > 0
      ? 'inset(0 0 0 100%)'
      : 'inset(0 100% 0 0)',
    opacity: 1,
  }),
  center: {
    clipPath: 'inset(0 0% 0 0%)',
    opacity: 1,
    transition: {
      clipPath: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
    },
  },
  exit: () => ({
    opacity: 0,
    transition: { duration: 0.4, ease: [0.4, 0, 1, 1] },
  }),
}

const textContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.35 },
  },
  exit: {
    transition: { staggerChildren: 0.04 },
  },
}

const textItem = {
  hidden: { opacity: 0, y: 30, skewY: 2 },
  visible: {
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -16,
    transition: { duration: 0.25 },
  },
}

const fadeItem = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
}

export default function Hero() {
  const prefersReduced                = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused]       = useState(false)
  const [direction, setDirection]     = useState(1)
  const [isAnimating, setIsAnimating] = useState(false)
  const timerRef                      = useRef(null)

  const goTo = useCallback((index, dir = 1) => {
    if (isAnimating) return
    setIsAnimating(true)
    setDirection(dir)
    setActiveIndex(index)
    setTimeout(() => setIsAnimating(false), 900)
  }, [isAnimating])

  const goNext = useCallback(() => {
    goTo((activeIndex + 1) % slides.length, 1)
  }, [activeIndex, goTo])

  const goPrev = useCallback(() => {
    goTo(activeIndex === 0 ? slides.length - 1 : activeIndex - 1, -1)
  }, [activeIndex, goTo])

  useEffect(() => {
    if (isPaused || prefersReduced) return
    timerRef.current = setInterval(goNext, AUTOPLAY_INTERVAL)
    return () => clearInterval(timerRef.current)
  }, [isPaused, goNext, prefersReduced])

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowLeft') goPrev()
      if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [goNext, goPrev])

  const handleScrollDown = () => {
    const target = document.querySelector('#products')
    if (!target) return
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: -80, duration: 1.4 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const slide = slides[activeIndex]

  return (
    <section
      id="hero"
      className="relative h-screen min-h-[640px] overflow-hidden bg-brand-black"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Hero carousel"
    >

      {/* ── Background images ── */}
      <AnimatePresence initial={false} custom={direction}>
        <m.div
          key={slide.id}
          custom={direction}
          variants={prefersReduced ? {} : imageVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 z-0"
        >
          <img
            src={slide.image}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-top"
            fetchpriority={activeIndex === 0 ? 'high' : 'auto'}
          />
          {/* Directional gradient — heavy left, fades right */}
          <div className="absolute inset-0 bg-gradient-to-r
                          from-brand-black via-brand-black/80
                          to-brand-black/10" />
          {/* Bottom fade */}
          <div className="absolute inset-0 bg-gradient-to-t
                          from-brand-black via-transparent
                          to-brand-black/50" />
        </m.div>
      </AnimatePresence>

      {/* ── Grain texture overlay ── */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.035]
                   pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
      />

      {/* ── Top bar ── */}
      <div className="absolute top-0 left-0 right-0 z-10
                      flex items-center justify-between
                      px-6 lg:px-20 pt-24">
        <div className="flex items-center gap-4">
          <div className="w-px h-5 bg-border-strong" />
          <span className="text-[9px] tracking-[0.4em] uppercase
                           text-text-muted">
            WildDogs Studio
          </span>
        </div>
        <AnimatePresence mode="wait">
          <m.span
            key={slide.code}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-[9px] tracking-[0.3em] uppercase
                       text-brand-orange/70"
          >
            {slide.code}
          </m.span>
        </AnimatePresence>
      </div>

      {/* ── Left geometric accent line ── */}
      <div className="absolute left-10 top-0 bottom-0 z-[2]
                      flex items-center pointer-events-none">
        <div className="w-px h-32 bg-gradient-to-b
                        from-transparent via-brand-orange to-transparent
                        opacity-40" />
      </div>

      {/* ── Large background slide number ── */}
      <div className="absolute left-6 bottom-32 z-[2]
                      pointer-events-none select-none overflow-hidden">
        <AnimatePresence mode="wait">
          <m.span
            key={activeIndex}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[9rem] leading-none
                       text-white/[0.04] select-none"
          >
            {String(activeIndex + 1).padStart(2, '0')}
          </m.span>
        </AnimatePresence>
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 h-full flex items-center
                      pt-20 pb-40">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-20">

          <AnimatePresence mode="wait">
            <m.div
              key={slide.id}
              variants={prefersReduced ? {} : textContainer}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="max-w-2xl"
            >

              {/* Eyebrow */}
              <m.div
                variants={fadeItem}
                className="flex items-center gap-3 mb-5"
              >
                <div className="w-1 h-3 bg-brand-orange shrink-0" />
                <span className="text-[10px] tracking-[0.4em] uppercase
                                 text-brand-orange font-medium">
                  {slide.eyebrow}
                </span>
              </m.div>

              {/* Headline */}
              <div className="overflow-hidden">
                <m.h1
                  variants={prefersReduced ? {} : textItem}
                  className="font-display text-brand-white leading-[0.88]
                             text-[clamp(4rem,11vw,9rem)]
                             tracking-tighter"
                >
                  {slide.headlineTop}
                </m.h1>
              </div>
              <div className="overflow-hidden">
                <m.h1
                  variants={prefersReduced ? {} : textItem}
                  className="font-display text-brand-orange leading-[0.88]
                             text-[clamp(4rem,11vw,9rem)]
                             tracking-tighter"
                >
                  {slide.headlineBottom}
                </m.h1>
              </div>

              {/* Accent rule */}
              <m.div
                variants={fadeItem}
                className="mt-4 mb-3 flex items-center gap-4"
              >
                <div className="h-px w-10 bg-brand-orange/40" />
                <span className="text-[9px] tracking-[0.3em] uppercase
                                 text-brand-orange/50">
                  {slide.accent}
                </span>
              </m.div>

              {/* Subtext */}
              <m.div variants={fadeItem} className="space-y-0.5 mb-8">
                <p className="text-text-secondary text-sm tracking-wide">
                  {slide.sub}
                </p>
                <p className="text-text-muted text-sm tracking-wide">
                  {slide.sub2}
                </p>
              </m.div>

              {/* CTA */}
              <m.div
                variants={fadeItem}
                className="flex items-center gap-6"
              >
                {/* Primary — outlined with fill reveal */}
                <button
                  onClick={() => {
                    const target = document.querySelector(slide.ctaHref)
                    if (!target) return
                    if (window.__lenis) {
                      window.__lenis.scrollTo(target, {
                        offset: -80,
                        duration: 1.4,
                      })
                    } else {
                      target.scrollIntoView({ behavior: 'smooth' })
                    }
                  }}
                  className="group relative flex items-center gap-3
                             border border-brand-orange px-7 py-3.5
                             overflow-hidden"
                >
                  <span className="absolute inset-0 bg-brand-orange
                                   translate-x-[-101%]
                                   group-hover:translate-x-0
                                   transition-transform duration-300
                                   ease-[cubic-bezier(0.22,1,0.36,1)]" />
                  <span className="relative z-10 text-[11px]
                                   tracking-[0.25em] uppercase
                                   text-brand-white font-medium">
                    {slide.cta}
                  </span>
                  <ArrowRight
                    size={14}
                    className="relative z-10 text-brand-white
                               group-hover:translate-x-1
                               transition-transform duration-200"
                  />
                </button>

                {/* Secondary */}
                <button
                  onClick={handleScrollDown}
                  className="flex items-center gap-2 text-[11px]
                             tracking-[0.25em] uppercase text-text-muted
                             hover:text-brand-white transition-colors
                             duration-200 group"
                >
                  Explore
                  <ArrowDown
                    size={12}
                    className="group-hover:translate-y-1
                               transition-transform duration-200"
                  />
                </button>
              </m.div>

            </m.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Vertical text — right edge, desktop only ── */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2
                      z-10 hidden lg:flex flex-col items-center gap-3">
        <div className="w-px h-12 bg-border-strong" />
        <span
          className="text-[9px] tracking-[0.35em] uppercase
                     text-text-muted whitespace-nowrap"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          WildDogs · Aggressive Streetwear · SS25
        </span>
        <div className="w-px h-12 bg-border-strong" />
      </div>

      {/* ── Prev / Next arrows — desktop only, very transparent ── */}
      <button
        onClick={goPrev}
        className="hidden lg:flex absolute left-4 lg:left-8
                   top-1/2 -translate-y-1/2 z-20
                   w-9 h-9 items-center justify-center
                   border border-white/10 bg-transparent
                   text-white/20 hover:border-brand-orange/60
                   hover:text-brand-orange
                   transition-all duration-200"
        aria-label="Previous slide"
      >
        <ArrowLeft size={16} strokeWidth={1} />
      </button>

      <button
        onClick={goNext}
        className="hidden lg:flex absolute right-4 lg:right-8
                   top-1/2 -translate-y-1/2 z-20
                   w-9 h-9 items-center justify-center
                   border border-white/10 bg-transparent
                   text-white/20 hover:border-brand-orange/60
                   hover:text-brand-orange
                   transition-all duration-200"
        aria-label="Next slide"
      >
        <ArrowRight size={16} strokeWidth={1} />
      </button>

      {/* ── Bottom bar ── */}
      <div className="absolute bottom-0 left-0 right-0 z-20
                      px-6 lg:px-20 pb-6">
        <div className="max-w-7xl mx-auto">

          {/* Stats row */}
          <div className="flex items-center w-fit
                          divide-x divide-border-subtle
                          border-t border-border-subtle pt-3 mb-4">
            {[
              { value: '280g', label: 'GSM Cotton' },
              { value: '48h',  label: 'Dispatch'   },
              { value: '100%', label: 'No Restock' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-0.5 px-5 first:pl-0"
              >
                <span className="font-display text-brand-white
                                 text-lg leading-none">
                  {stat.value}
                </span>
                <span className="text-[9px] tracking-[0.25em]
                                 uppercase text-text-muted">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Counter + dots + mobile arrows + scroll */}
          <div className="flex items-center justify-between">

            <div className="flex items-center gap-4">

              {/* Slide counter */}
              <div className="flex items-center gap-2">
                <span className="font-display text-brand-white
                                 text-xl leading-none tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <div className="w-5 h-px bg-border-strong" />
                <span className="font-display text-text-muted
                                 text-xl leading-none tabular-nums">
                  {String(slides.length).padStart(2, '0')}
                </span>
              </div>

              {/* Dots */}
              <div className="flex items-center gap-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      goTo(index, index > activeIndex ? 1 : -1)
                    }
                    aria-label={`Go to slide ${index + 1}`}
                    className={cn(
                      'transition-all duration-300',
                      activeIndex === index
                        ? 'w-6 h-0.5 bg-brand-orange'
                        : 'w-1.5 h-1.5 rounded-full bg-border-strong hover:bg-text-muted'
                    )}
                  />
                ))}
              </div>

              {/* Mobile prev/next — only on small screens */}
              <div className="flex items-center gap-2 lg:hidden">
                <button
                  onClick={goPrev}
                  className="w-8 h-8 flex items-center justify-center
                             border border-white/10 text-white/30
                             hover:border-brand-orange/50
                             hover:text-brand-orange
                             transition-all duration-200"
                  aria-label="Previous slide"
                >
                  <ArrowLeft size={14} strokeWidth={1} />
                </button>
                <button
                  onClick={goNext}
                  className="w-8 h-8 flex items-center justify-center
                             border border-white/10 text-white/30
                             hover:border-brand-orange/50
                             hover:text-brand-orange
                             transition-all duration-200"
                  aria-label="Next slide"
                >
                  <ArrowRight size={14} strokeWidth={1} />
                </button>
              </div>

            </div>

            {/* Scroll down */}
            <button
              onClick={handleScrollDown}
              className="hidden sm:flex flex-col items-center
                         gap-1.5 group"
            >
              <span className="text-[9px] tracking-[0.3em] uppercase
                               text-text-muted group-hover:text-brand-white
                               transition-colors duration-150">
                Scroll
              </span>
              <m.div
                animate={{ y: [0, 5, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="w-px h-5 bg-gradient-to-b
                           from-text-muted to-transparent"
              />
            </button>

          </div>

          {/* Progress bar */}
          <div className="mt-3 w-full h-px bg-border-subtle">
            <m.div
              key={activeIndex}
              className="h-full bg-brand-orange origin-left"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: isPaused ? undefined : 1 }}
              transition={{
                duration: AUTOPLAY_INTERVAL / 1000,
                ease: 'linear',
              }}
            />
          </div>

        </div>
      </div>

    </section>
  )
}