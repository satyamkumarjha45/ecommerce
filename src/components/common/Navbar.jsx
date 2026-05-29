import { useState, useEffect, useRef } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { cn } from '@/utils/cn'
import { navbarSlideDown, mobileMenuVariant } from '@/utils/animations'
import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'
import { navLinks } from '@/data/nav'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const menuRef = useRef(null)

  const itemCount = useCartStore((s) => s.getItemCount())
  const openCart = useUIStore((s) => s.openCart)

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
      // Close mobile menu on scroll
      if (mobileOpen) setMobileOpen(false)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [mobileOpen])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [mobileOpen])

  return (
    <>
      <m.header
        variants={navbarSlideDown}
        initial="hidden"
        animate="visible"
        className={cn(
          'fixed top-0 left-0 right-0 z-50',
          'transition-all duration-300',
          scrolled
            ? 'bg-brand-black/95 backdrop-blur-sm border-b border-border-subtle'
            : 'bg-transparent'
        )}
      >
        {/*
          Responsive inner: px-4 on mobile → px-6 on sm → px-8 on lg
          Height: h-14 on mobile → h-16 on sm → h-20 on lg
        */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20">

            {/* Logo — slightly smaller on mobile */}
            <a
              href="/"
              className="font-display text-xl sm:text-2xl lg:text-3xl text-brand-white
                         hover:text-brand-orange transition-colors duration-150
                         shrink-0"
            >
              WILDDOGS
            </a>

            {/* Desktop nav — hidden below lg */}
            <nav className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm tracking-widest uppercase text-text-secondary
                             hover:text-brand-white transition-colors duration-150
                             relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px
                                   bg-brand-orange transition-all duration-300
                                   group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-1 sm:gap-2">

              {/* Cart — larger touch target on mobile */}
              <button
                onClick={openCart}
                className="relative p-2.5 sm:p-2 text-text-secondary hover:text-brand-white
                           transition-colors duration-150 rounded-md
                           focus-visible:outline-none focus-visible:ring-2
                           focus-visible:ring-brand-orange"
                aria-label={`Open cart${itemCount > 0 ? `, ${itemCount} item${itemCount > 1 ? 's' : ''}` : ''}`}
              >
                <ShoppingBag size={22} strokeWidth={1.5} />

                <AnimatePresence>
                  {itemCount > 0 && (
                    <m.span
                      key="cart-count"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute -top-0.5 -right-0.5 w-4 h-4
                                 bg-brand-orange rounded-full
                                 flex items-center justify-center
                                 text-[10px] font-medium text-brand-white
                                 pointer-events-none"
                    >
                      {itemCount > 9 ? '9+' : itemCount}
                    </m.span>
                  )}
                </AnimatePresence>
              </button>

              {/* Mobile toggle — hidden on lg+ */}
              <button
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden p-2.5 text-text-secondary hover:text-brand-white
                           transition-colors duration-150 rounded-md
                           focus-visible:outline-none focus-visible:ring-2
                           focus-visible:ring-brand-orange"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mobileOpen ? (
                    <m.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="block"
                    >
                      <X size={22} strokeWidth={1.5} />
                    </m.span>
                  ) : (
                    <m.span
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="block"
                    >
                      <Menu size={22} strokeWidth={1.5} />
                    </m.span>
                  )}
                </AnimatePresence>
              </button>

            </div>
          </div>
        </div>
      </m.header>

      {/* Mobile menu overlay backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-black/40 lg:hidden"
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile menu panel
          top must match the navbar height: top-14 on mobile, top-16 on sm
          lg:hidden prevents it from showing on desktop
      */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="mobile-menu"
            ref={menuRef}
            variants={mobileMenuVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-14 sm:top-16 left-0 right-0 z-40
                       bg-brand-black/98 backdrop-blur-sm
                       border-b border-border-subtle
                       lg:hidden
                       max-h-[calc(100dvh-3.5rem)] sm:max-h-[calc(100dvh-4rem)]
                       overflow-y-auto overscroll-contain"
          >
            <nav
              className="flex flex-col px-4 sm:px-6 py-6 gap-1
                         pb-[calc(1.5rem+env(safe-area-inset-bottom))]"
              aria-label="Mobile navigation"
            >
              {navLinks.map((link, i) => (
                <m.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center py-3.5 px-2
                             text-lg sm:text-xl tracking-widest uppercase
                             text-text-secondary hover:text-brand-white
                             active:text-brand-orange
                             transition-colors duration-150 font-display
                             border-b border-border-subtle/40 last:border-0
                             rounded-sm"
                >
                  {link.label}
                </m.a>
              ))}
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}