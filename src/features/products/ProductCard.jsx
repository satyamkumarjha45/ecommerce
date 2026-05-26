import { useState, useEffect, useRef } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import { Heart, ShoppingBag, Eye } from 'lucide-react'
import { cn } from '@/utils/cn'
import { staggerItem } from '@/utils/animations'
import { formatPrice, getDiscountPercent } from '@/utils/formatPrice'
import { useCart } from '@/hooks/useCart'
import { useWishlist } from '@/hooks/useWishlist'
import { useUIStore } from '@/store/uiStore'
import ProductBadge from './ProductBadge'

export default function ProductCard({ product }) {
  const [isHovered, setIsHovered]     = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [imageLoaded, setImageLoaded] = useState(false)
  const intervalRef                   = useRef(null)

  const { addAndOpen } = useCart()
  const { toggle, isWishlisted } = useWishlist()
  const openQuickView = useUIStore((s) => s.openQuickView)

  const isSoldOut  = product.sizes.length === 0
  const discount   = getDiscountPercent(product.originalPrice, product.price)
  const wishlisted = isWishlisted(product.id)

  // Cycle through images on hover
  useEffect(() => {
    if (isHovered && product.images.length > 1) {
      intervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % product.images.length)
      }, 1200)
    } else {
      clearInterval(intervalRef.current)
      setActiveIndex(0)
    }
    return () => clearInterval(intervalRef.current)
  }, [isHovered, product.images.length])

  const handleAddToCart = (e) => {
    e.stopPropagation()
    if (isSoldOut) return
    addAndOpen(product, product.sizes[0])
  }

  const handleWishlist = (e) => {
    e.stopPropagation()
    toggle(product.id)
  }

  const handleQuickView = (e) => {
    e.stopPropagation()
    openQuickView(product.id)
  }

  return (
    <m.article
      variants={staggerItem}
      className="group relative flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ── Image container ── */}
      <div className="relative overflow-hidden aspect-[3/4] bg-surface-card">

        {/* All images stacked — active one visible */}
        {product.images.map((src, index) => (
          <m.img
            key={src}
            src={src}
            alt={`${product.name} angle ${index + 1}`}
            loading={index === 0 ? 'eager' : 'lazy'}
            onLoad={() => index === 0 && setImageLoaded(true)}
            animate={{ opacity: activeIndex === index ? 1 : 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ))}

        {/* Skeleton loader */}
        <AnimatePresence>
          {!imageLoaded && (
            <m.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-surface-elevated animate-pulse"
            />
          )}
        </AnimatePresence>

        {/* Badge — top left */}
        <div className="absolute top-3 left-3 z-10">
          <ProductBadge badge={product.badge} isSoldOut={isSoldOut} />
        </div>

        {/* Wishlist — top right */}
        <m.button
          onClick={handleWishlist}
          whileTap={{ scale: 0.85 }}
          className={cn(
            'absolute top-3 right-3 z-10',
            'w-8 h-8 flex items-center justify-center',
            'bg-brand-black/60 backdrop-blur-sm',
            'transition-colors duration-150',
            wishlisted
              ? 'text-brand-orange'
              : 'text-brand-white/70 hover:text-brand-white'
          )}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            size={15}
            strokeWidth={1.5}
            className={cn(wishlisted && 'fill-brand-orange')}
          />
        </m.button>

        {/* Image angle dots — bottom left, shows on hover */}
        <AnimatePresence>
          {isHovered && product.images.length > 1 && (
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-12 left-3 z-10 flex gap-1"
            >
              {product.images.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => {
                    e.stopPropagation()
                    setActiveIndex(index)
                  }}
                  className={cn(
                    'transition-all duration-300',
                    activeIndex === index
                      ? 'w-4 h-1 bg-brand-white'
                      : 'w-1 h-1 bg-brand-white/40 hover:bg-brand-white/70'
                  )}
                  aria-label={`View angle ${index + 1}`}
                />
              ))}
            </m.div>
          )}
        </AnimatePresence>

        {/* Hover overlay — add to cart + quick view */}
        <AnimatePresence>
          {isHovered && !isSoldOut && (
            <m.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-0 left-0 right-0 z-10
                         flex flex-col gap-1.5 p-3"
            >
              <button
                onClick={handleAddToCart}
                className="w-full flex items-center justify-center gap-2
                           bg-brand-orange text-brand-white
                           py-2.5 text-xs tracking-widest uppercase font-medium
                           hover:bg-brand-orange-light
                           transition-colors duration-150"
              >
                <ShoppingBag size={13} strokeWidth={2} />
                Add to cart
              </button>
              <button
                onClick={handleQuickView}
                className="w-full flex items-center justify-center gap-2
                           bg-brand-black/80 backdrop-blur-sm text-brand-white
                           py-2 text-xs tracking-widest uppercase font-medium
                           hover:bg-brand-black
                           transition-colors duration-150
                           border border-border-default"
              >
                <Eye size={13} strokeWidth={2} />
                Quick view
              </button>
            </m.div>
          )}
        </AnimatePresence>

        {/* Sold out overlay */}
        {isSoldOut && (
          <div className="absolute inset-0 bg-brand-black/50
                          flex items-center justify-center">
            <span className="text-xs tracking-widest uppercase text-text-muted">
              Sold out
            </span>
          </div>
        )}
      </div>

      {/* ── Card info ── */}
      <div className="mt-3 flex flex-col gap-1">
        <p className="text-[10px] tracking-[0.3em] uppercase text-text-muted">
          {product.category}
        </p>
        <h3 className="font-display text-brand-white text-xl leading-tight
                       group-hover:text-brand-orange transition-colors duration-150">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-sm font-medium text-brand-white">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <>
              <span className="text-xs text-text-muted line-through">
                {formatPrice(product.originalPrice)}
              </span>
              <span className="text-xs text-brand-orange font-medium">
                {discount}% off
              </span>
            </>
          )}
        </div>
        {!isSoldOut && (
          <div className="flex gap-1 mt-1">
            {product.sizes.slice(0, 5).map((size) => (
              <span
                key={size}
                className="text-[9px] tracking-wider text-text-muted
                           border border-border-subtle px-1 py-0.5"
              >
                {size}
              </span>
            ))}
            {product.sizes.length > 5 && (
              <span className="text-[9px] text-text-muted">
                +{product.sizes.length - 5}
              </span>
            )}
          </div>
        )}
      </div>
    </m.article>
  )
}