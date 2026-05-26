import { m } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'
import { staggerContainer, fadeUp } from '@/utils/animations'
import { featuredProducts } from '@/data/products'
import { Button } from '@/components/ui/Button'
import ProductCard from './ProductCard'

export default function ProductGrid() {
  const prefersReduced = useReducedMotion()

  return (
    <section
      id="products"
      className="bg-brand-black py-section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-20">

        {/* Section header */}
        <m.div
          variants={prefersReduced ? {} : fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between
                     gap-4 mb-12"
        >
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-brand-orange mb-2">
              Featured drop
            </p>
            <h2 className="font-display text-brand-white text-5xl lg:text-6xl leading-none">
              The Pack
            </h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="self-start sm:self-auto"
          >
            View all
          </Button>
        </m.div>

        {/* Product grid */}
        <m.div
          variants={prefersReduced ? {} : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
        >
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </m.div>

      </div>
    </section>
  )
}