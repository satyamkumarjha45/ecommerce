import { m, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { fadeUp, fadeIn, staggerContainer, staggerItem } from '@/utils/animations'

function LookbookImage({ src, alt, className, delay = 0 }) {
  const prefersReduced = useReducedMotion()

  return (
    <m.div
      variants={prefersReduced ? {} : fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay }}
      className={`overflow-hidden bg-surface-card ${className}`}
    >
      <m.img
        src={src}
        alt={alt}
        loading="lazy"
        whileHover={{ scale: 1.04 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full h-full object-cover"
      />
    </m.div>
  )
}

export default function Lookbook() {
  const prefersReduced = useReducedMotion()

  return (
    <section
      id="lookbook"
      className="bg-surface py-section overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-20">

        <m.p
          variants={prefersReduced ? {} : fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="text-[10px] tracking-[0.4em] uppercase text-brand-orange mb-12"
        >
          SS25 Lookbook
        </m.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">

          {/* ── Left — asymmetric image grid ── */}
          <div className="grid grid-cols-2 gap-3 lg:gap-4">

            <LookbookImage
              src="/look1.webp"
              alt="WildDogs lookbook image 1"
              className="col-span-1 h-64 lg:h-96"
              delay={0}
            />

            <div className="col-span-1 flex flex-col gap-3 lg:gap-4">
              <LookbookImage
                src="/look2.webp"
                alt="WildDogs lookbook image 2"
                className="h-32 lg:h-44"
                delay={0.1}
              />
              <LookbookImage
                src="/look3.webp"
                alt="WildDogs lookbook image 3"
                className="h-32 lg:h-44"
                delay={0.2}
              />
            </div>

            <LookbookImage
              src="/look4.webp"
              alt="WildDogs lookbook image 4"
              className="col-span-2 h-32 lg:h-44"
              delay={0.3}
            />

          </div>

          {/* ── Right — brand copy ── */}
          <m.div
            variants={prefersReduced ? {} : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col gap-6"
          >

            <div className="overflow-hidden">
              <m.h2
                variants={staggerItem}
                className="font-display text-brand-white leading-none
                           text-[clamp(3.5rem,7vw,7rem)]"
              >
                BUILT FOR
              </m.h2>
            </div>
            <div className="overflow-hidden">
              <m.h2
                variants={staggerItem}
                className="font-display text-brand-orange leading-none
                           text-[clamp(3.5rem,7vw,7rem)]"
              >
                THE PACK
              </m.h2>
            </div>

            <m.p
              variants={staggerItem}
              className="text-text-secondary text-sm lg:text-base
                         leading-relaxed max-w-sm"
            >
              WildDogs is not for everyone. Every piece is designed
              for those who move with intent — aggressive silhouettes,
              premium materials, zero compromise.
            </m.p>

            <m.div
              variants={staggerItem}
              className="grid grid-cols-3 gap-4 py-6
                         border-t border-b border-border-subtle"
            >
              {[
                { value: '280g', label: 'GSM Cotton' },
                { value: '48h',  label: 'Dispatch' },
                { value: '100%', label: 'No Restock' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className="font-display text-brand-white text-3xl lg:text-4xl leading-none">
                    {stat.value}
                  </span>
                  <span className="text-[10px] tracking-widest uppercase text-text-muted">
                    {stat.label}
                  </span>
                </div>
              ))}
            </m.div>

            <m.a
              variants={staggerItem}
              href="#products"
              className="inline-flex items-center gap-2 text-sm tracking-widest
                         uppercase text-brand-white group w-fit
                         border-b border-border-default pb-1
                         hover:border-brand-orange hover:text-brand-orange
                         transition-colors duration-200"
            >
              Shop the collection
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5
                           transition-transform duration-200"
              />
            </m.a>

          </m.div>
        </div>
      </div>
    </section>
  )
}