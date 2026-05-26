import { useState } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import { X, ShoppingBag, Heart, ChevronLeft, ChevronRight } from 'lucide-react'
import { scaleUp } from '@/utils/animations'
import { cn } from '@/utils/cn'
import { formatPrice, getDiscountPercent } from '@/utils/formatPrice'
import { useUIStore } from '@/store/uiStore'
import { useCart } from '@/hooks/useCart'
import { useWishlist } from '@/hooks/useWishlist'
import { products } from '@/data/products'
import { Button } from '@/components/ui/Button'
import ProductBadge from '@/features/products/ProductBadge'
import Lightbox from '@/components/common/Lightbox'

export default function QuickViewModal() {
  const { isQuickViewOpen, activeProductId, closeQuickView } = useUIStore()
  const { addAndOpen } = useCart()
  const { toggle, isWishlisted } = useWishlist()

  const product    = products.find((p) => p.id === activeProductId)
  const [activeImage, setActiveImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState(null)
  const [sizeError, setSizeError] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  if (!product) return null

  const isSoldOut  = product.sizes.length === 0
  const discount   = getDiscountPercent(product.originalPrice, product.price)
  const wishlisted = isWishlisted(product.id)

  const handlePrev = () =>
    setActiveImage((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    )

  const handleNext = () =>
    setActiveImage((prev) => (prev + 1) % product.images.length)

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true)
      setTimeout(() => setSizeError(false), 2000)
      return
    }
    addAndOpen(product, selectedSize)
    closeQuickView()
  }

  const handleClose = () => {
    closeQuickView()
    setActiveImage(0)
    setSelectedSize(null)
    setSizeError(false)
     setLightboxOpen(false)  // ← add this line
  }

  return (
    <AnimatePresence>
      {isQuickViewOpen && (
        <>
          {/* Backdrop */}
          <m.div
            key="qv-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleClose}
            className="fixed inset-0 bg-brand-black/80
                       backdrop-blur-sm z-50"
            aria-hidden="true"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center
                          justify-center p-4 lg:p-8">
            <m.div
              key="qv-modal"
              variants={scaleUp}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative w-full max-w-4xl max-h-[90vh]
                         bg-surface border border-border-subtle
                         overflow-hidden flex flex-col lg:flex-row"
              onClick={(e) => e.stopPropagation()}
            >

              {/* ── Left — image gallery ── */}
              <div className="lg:w-1/2 flex flex-col">

                {/* Main image */}
               {/* Main image */}
<div
  className="relative aspect-[3/4] lg:aspect-auto
             lg:flex-1 bg-surface-card overflow-hidden
             cursor-zoom-in"
  onClick={() => setLightboxOpen(true)}
>

                  {/* Images */}
                  {product.images.map((src, index) => (
                    <m.img
                      key={src}
                      src={src}
                      alt={`${product.name} angle ${index + 1}`}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      animate={{ opacity: activeImage === index ? 1 : 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ))}

                  {/* Prev / Next arrows */}
                  <button
                    onClick={handlePrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2
                               w-8 h-8 flex items-center justify-center
                               bg-brand-black/60 backdrop-blur-sm
                               text-brand-white hover:text-brand-orange
                               transition-colors duration-150 z-10"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={16} strokeWidth={1.5} />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2
                               w-8 h-8 flex items-center justify-center
                               bg-brand-black/60 backdrop-blur-sm
                               text-brand-white hover:text-brand-orange
                               transition-colors duration-150 z-10"
                    aria-label="Next image"
                  >
                    <ChevronRight size={16} strokeWidth={1.5} />
                  </button>

                  {/* Image counter */}
                  <div className="absolute bottom-3 right-3 z-10
                                  bg-brand-black/60 backdrop-blur-sm
                                  px-2 py-1">
                    <span className="text-[10px] tracking-widest text-brand-white">
                      {activeImage + 1} / {product.images.length}
                    </span>
                  </div>

                  {/* Badge */}
                  <div className="absolute top-3 left-3 z-10">
                    <ProductBadge
                      badge={product.badge}
                      isSoldOut={isSoldOut}
                    />
                  </div>
                </div>

                {/* Thumbnail strip */}
                <div className="flex gap-2 p-3 bg-surface-card
                                overflow-x-auto scrollbar-none">
                  {product.images.map((src, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveImage(index)}
                      className={cn(
                        'shrink-0 w-14 h-14 overflow-hidden',
                        'transition-all duration-150',
                        activeImage === index
                          ? 'ring-2 ring-brand-orange ring-offset-1 ring-offset-surface-card'
                          : 'opacity-50 hover:opacity-80'
                      )}
                      aria-label={`View angle ${index + 1}`}
                    >
                      <img
                        src={src}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>

              </div>

              {/* ── Right — product details ── */}
              <div className="lg:w-1/2 flex flex-col gap-5
                              p-6 lg:p-8 overflow-y-auto">

                {/* Close button */}
                <button
                  onClick={handleClose}
                  className="absolute top-4 right-4 z-10
                             text-text-secondary hover:text-brand-white
                             transition-colors duration-150"
                  aria-label="Close quick view"
                >
                  <X size={20} strokeWidth={1.5} />
                </button>

                {/* Category */}
                <p className="text-[10px] tracking-[0.4em] uppercase
                              text-brand-orange">
                  {product.category}
                </p>

                {/* Name */}
                <h2 className="font-display text-brand-white
                               text-3xl lg:text-4xl leading-none">
                  {product.name}
                </h2>

                {/* Price */}
                <div className="flex items-center gap-3">
                  <span className="font-display text-brand-white text-2xl">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <>
                      <span className="text-sm text-text-muted line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                      <span className="text-sm text-brand-orange font-medium">
                        {discount}% off
                      </span>
                    </>
                  )}
                </div>

                {/* Description */}
                <p className="text-text-secondary text-sm leading-relaxed
                              border-t border-border-subtle pt-4">
                  {product.description}
                </p>

                {/* Size selector */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs tracking-widest uppercase
                                  text-text-secondary">
                      Select size
                    </p>
                    <button className="text-[10px] tracking-widest uppercase
                                       text-text-muted hover:text-brand-white
                                       transition-colors duration-150
                                       border-b border-border-subtle pb-0.5">
                      Size guide
                    </button>
                  </div>

                  {isSoldOut ? (
                    <p className="text-sm text-text-muted tracking-wide">
                      This product is currently sold out.
                    </p>
                  ) : (
                    <>
                      <div className="flex flex-wrap gap-2">
                        {product.sizes.map((size) => (
                          <button
                            key={size}
                            onClick={() => {
                              setSelectedSize(size)
                              setSizeError(false)
                            }}
                            className={cn(
                              'px-3 py-2 text-xs tracking-widest uppercase',
                              'border transition-all duration-150',
                              selectedSize === size
                                ? 'border-brand-orange text-brand-orange bg-brand-orange/10'
                                : 'border-border-default text-text-secondary hover:border-border-strong hover:text-brand-white'
                            )}
                          >
                            {size}
                          </button>
                        ))}
                      </div>

                      {/* Size error */}
                      <AnimatePresence>
                        {sizeError && (
                          <m.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="text-[11px] text-brand-red tracking-wide"
                          >
                            Please select a size before adding to cart.
                          </m.p>
                        )}
                      </AnimatePresence>
                    </>
                  )}
                </div>

                {/* Action buttons */}
                <div className="flex flex-col gap-3 mt-auto pt-4
                                border-t border-border-subtle">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={handleAddToCart}
                    disabled={isSoldOut}
                    className="w-full uppercase tracking-widest
                               flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={16} strokeWidth={1.5} />
                    {isSoldOut ? 'Sold out' : 'Add to cart'}
                  </Button>

                  <Button
                    variant="ghost"
                    size="md"
                    onClick={() => toggle(product.id)}
                    className={cn(
                      'w-full uppercase tracking-widest',
                      'flex items-center justify-center gap-2',
                      wishlisted && 'text-brand-orange border-brand-orange/40'
                    )}
                  >
                    <Heart
                      size={16}
                      strokeWidth={1.5}
                      className={cn(wishlisted && 'fill-brand-orange')}
                    />
                    {wishlisted ? 'Wishlisted' : 'Add to wishlist'}
                  </Button>
                </div>

              </div>
            </m.div>
          </div>
          {/* Lightbox */}
<AnimatePresence>
  {lightboxOpen && (
    <Lightbox
      images={product.images}
      initialIndex={activeImage}
      onClose={() => setLightboxOpen(false)}
    />
  )}
</AnimatePresence>
        </>
      )}
    </AnimatePresence>
  )
}