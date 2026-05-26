import { useState, useEffect } from 'react'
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

  const itemCount = useCartStore((s) => s.getItemCount())
  const openCart = useUIStore((s) => s.openCart)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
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
        <div className="max-w-7xl mx-auto px-container-sm lg:px-container-lg">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* Logo */}
            <a
              href="/"
              className="font-display text-2xl lg:text-3xl text-brand-white
                         hover:text-brand-orange transition-colors duration-150"
            >
              WILDDOGS
            </a>

            {/* Desktop nav */}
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
            <div className="flex items-center gap-4">

              {/* Cart */}
              <button
                onClick={openCart}
                className="relative p-2 text-text-secondary hover:text-brand-white
                           transition-colors duration-150"
                aria-label="Open cart"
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
                                 text-[10px] font-medium text-brand-white"
                    >
                      {itemCount > 9 ? '9+' : itemCount}
                    </m.span>
                  )}
                </AnimatePresence>
              </button>

              {/* Mobile toggle */}
              <button
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden p-2 text-text-secondary hover:text-brand-white
                           transition-colors duration-150"
                aria-label="Toggle menu"
              >
                {mobileOpen
                  ? <X size={22} strokeWidth={1.5} />
                  : <Menu size={22} strokeWidth={1.5} />}
              </button>

            </div>
          </div>
        </div>
      </m.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            variants={mobileMenuVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-16 left-0 right-0 z-40
                       bg-brand-black/98 backdrop-blur-sm
                       border-b border-border-subtle
                       lg:hidden"
          >
            <nav className="flex flex-col px-container-sm py-6 gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-xl tracking-widest uppercase
                             text-text-secondary hover:text-brand-white
                             transition-colors duration-150 font-display"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}