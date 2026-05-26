import { m } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'
import HeroBackground from './HeroBackground'
import HeroCTA from './HeroCTA'
import { staggerContainer, staggerItem } from '@/utils/animations'

export default function Hero() {
  const prefersReduced = useReducedMotion()

  const containerVariants = prefersReduced
    ? {}
    : {
        ...staggerContainer,
        visible: {
          ...staggerContainer.visible,
          transition: {
            staggerChildren: 0.12,
            delayChildren: 0.3,
          },
        },
      }

  return (
    <section
      id="hero"
      className="relative h-screen min-h-[600px] flex items-center overflow-hidden"
    >
      <HeroBackground />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-20">
        <m.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >

          {/* Eyebrow label */}
          <m.p
            variants={staggerItem}
            className="text-brand-orange text-xs tracking-[0.4em] uppercase mb-6 font-medium"
          >
            New collection — SS25
          </m.p>

          {/* Main headline */}
          <div className="overflow-hidden">
            <m.h1
              variants={staggerItem}
              className="font-display text-brand-white leading-none
                         text-[clamp(4rem,12vw,10rem)]"
            >
              WILD
            </m.h1>
          </div>
          <div className="overflow-hidden">
            <m.h1
              variants={staggerItem}
              className="font-display text-brand-orange leading-none
                         text-[clamp(4rem,12vw,10rem)]"
            >
              DOGS
            </m.h1>
          </div>

          {/* Subtext */}
          <m.p
            variants={staggerItem}
            className="mt-6 text-text-secondary text-sm lg:text-base
                       max-w-sm leading-relaxed tracking-wide"
          >
            Aggressive streetwear for those who run in packs.
            Limited drops. No restocks.
          </m.p>

          {/* CTA */}
          <HeroCTA />

        </m.div>
      </div>

      {/* Scroll indicator */}
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10
                   flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-text-muted">
          Scroll
        </span>
        <m.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-text-muted to-transparent"
        />
      </m.div>

    </section>
  )
}