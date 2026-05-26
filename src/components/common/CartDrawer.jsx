import { m, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react'
import { slideInRight } from '@/utils/animations'
import { cn } from '@/utils/cn'
import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'
import { formatPrice } from '@/utils/formatPrice'
import { Button } from '@/components/ui/Button'

// Individual cart item row
function CartItem({ item }) {
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const removeItem     = useCartStore((s) => s.removeItem)

  return (
    <m.div
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="flex gap-4 py-4 border-b border-border-subtle"
    >
      {/* Product image */}
      <div className="w-20 h-24 shrink-0 bg-surface-card overflow-hidden">
        <img
          src={item.images[0]}
          alt={item.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Item details */}
      <div className="flex-1 flex flex-col gap-1 min-w-0">

        {/* Name */}
        <p className="text-sm font-medium text-brand-white leading-tight truncate">
          {item.name}
        </p>

        {/* Size */}
        <p className="text-[11px] tracking-widest uppercase text-text-muted">
          Size: {item.selectedSize}
        </p>

        {/* Price */}
        <p className="text-sm text-brand-orange font-medium mt-auto">
          {formatPrice(item.price * item.quantity)}
        </p>

        {/* Quantity controls + remove */}
        <div className="flex items-center justify-between mt-2">

          {/* Quantity stepper */}
          <div className="flex items-center border border-border-default">
            <button
              onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
              className="w-7 h-7 flex items-center justify-center
                         text-text-secondary hover:text-brand-white
                         transition-colors duration-150"
              aria-label="Decrease quantity"
            >
              <Minus size={11} strokeWidth={2} />
            </button>

            <span className="w-7 h-7 flex items-center justify-center
                             text-sm text-brand-white border-x border-border-default">
              {item.quantity}
            </span>

            <button
              onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
              className="w-7 h-7 flex items-center justify-center
                         text-text-secondary hover:text-brand-white
                         transition-colors duration-150"
              aria-label="Increase quantity"
            >
              <Plus size={11} strokeWidth={2} />
            </button>
          </div>

          {/* Remove button */}
          <button
            onClick={() => removeItem(item.id, item.selectedSize)}
            className="text-text-muted hover:text-brand-red
                       transition-colors duration-150 p-1"
            aria-label="Remove item"
          >
            <Trash2 size={14} strokeWidth={1.5} />
          </button>

        </div>
      </div>
    </m.div>
  )
}

// Empty state
function EmptyCart({ onClose }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-5 px-6">
      <div className="w-16 h-16 border border-border-default
                      flex items-center justify-center">
        <ShoppingBag size={24} strokeWidth={1} className="text-text-muted" />
      </div>
      <div className="text-center">
        <p className="font-display text-brand-white text-2xl mb-2">
          Your cart is empty
        </p>
        <p className="text-text-secondary text-sm">
          Add something from the drop.
        </p>
      </div>
      <Button
        variant="outline"
        size="sm"
        onClick={onClose}
        className="uppercase tracking-widest"
      >
        Continue shopping
      </Button>
    </div>
  )
}

export default function CartDrawer() {
  const prefersReduced = useReducedMotion()

  const items      = useCartStore((s) => s.items)
  const clearCart  = useCartStore((s) => s.clearCart)
  const getTotal   = useCartStore((s) => s.getTotal)
  const isOpen     = useUIStore((s) => s.isCartOpen)
  const closeCart  = useUIStore((s) => s.closeCart)

  const total      = getTotal()
  const itemCount  = items.reduce((sum, item) => sum + item.quantity, 0)

  const drawerVariants = prefersReduced
    ? {
        hidden:  { opacity: 0 },
        visible: { opacity: 1 },
        exit:    { opacity: 0 },
      }
    : slideInRight

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <m.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            className="fixed inset-0 bg-brand-black/70
                       backdrop-blur-sm z-40"
            aria-hidden="true"
          />

          {/* Drawer panel */}
          <m.aside
            key="drawer"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 h-full w-full max-w-sm
                       bg-surface z-50 flex flex-col
                       border-l border-border-subtle"
            aria-label="Shopping cart"
            role="dialog"
            aria-modal="true"
          >

            {/* ── Header ── */}
            <div className="flex items-center justify-between
                            px-6 py-5 border-b border-border-subtle shrink-0">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-brand-white text-2xl leading-none">
                  Cart
                </h2>
                {itemCount > 0 && (
                  <span className="text-xs text-text-muted tracking-wider">
                    ({itemCount} {itemCount === 1 ? 'item' : 'items'})
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4">
                {/* Clear cart */}
                {items.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-[11px] tracking-widest uppercase
                               text-text-muted hover:text-brand-red
                               transition-colors duration-150"
                  >
                    Clear all
                  </button>
                )}

                {/* Close */}
                <button
                  onClick={closeCart}
                  className="text-text-secondary hover:text-brand-white
                             transition-colors duration-150 p-1"
                  aria-label="Close cart"
                >
                  <X size={20} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* ── Items or Empty state ── */}
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <EmptyCart onClose={closeCart} />
              ) : (
                <div className="px-6">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <CartItem
                        key={`${item.id}-${item.selectedSize}`}
                        item={item}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* ── Footer — totals + checkout ── */}
            <AnimatePresence>
              {items.length > 0 && (
                <m.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ duration: 0.25 }}
                  className="shrink-0 px-6 py-6 border-t border-border-subtle
                             flex flex-col gap-4"
                >

                  {/* Order summary */}
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary tracking-wide">
                        Subtotal
                      </span>
                      <span className="text-sm text-brand-white font-medium">
                        {formatPrice(total)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary tracking-wide">
                        Shipping
                      </span>
                      <span className={cn(
                        'text-sm font-medium',
                        total >= 2999
                          ? 'text-green-400'
                          : 'text-text-secondary'
                      )}>
                        {total >= 2999 ? 'Free' : formatPrice(199)}
                      </span>
                    </div>

                    {/* Free shipping progress */}
                    {total < 2999 && (
                      <div className="mt-1">
                        <div className="flex justify-between mb-1">
                          <span className="text-[10px] text-text-muted tracking-wide">
                            Add {formatPrice(2999 - total)} more for free shipping
                          </span>
                        </div>
                        <div className="w-full h-0.5 bg-border-default">
                          <m.div
                            className="h-full bg-brand-orange"
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min((total / 2999) * 100, 100)}%` }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Total */}
                    <div className="flex items-center justify-between
                                    pt-3 border-t border-border-subtle mt-1">
                      <span className="text-sm font-medium text-brand-white tracking-wide">
                        Total
                      </span>
                      <span className="font-display text-brand-white text-xl">
                        {formatPrice(total >= 2999 ? total : total + 199)}
                      </span>
                    </div>
                  </div>

                  {/* Checkout button */}
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full uppercase tracking-widest"
                    onClick={() => {
                      // Phase 2 — wire to Stripe / payment gateway
                      alert('Checkout coming in Phase 2!')
                    }}
                  >
                    Checkout
                  </Button>

                  {/* Trust signal */}
                  <p className="text-[10px] text-text-muted tracking-wider
                                text-center">
                    Secure checkout · Free returns · 48h dispatch
                  </p>

                </m.div>
              )}
            </AnimatePresence>

          </m.aside>
        </>
      )}
    </AnimatePresence>
  )
}