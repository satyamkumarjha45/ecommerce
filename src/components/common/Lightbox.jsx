import { useState, useRef, useCallback, useEffect } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/utils/cn'

const ZOOM_SCALE = 2.5  // how much to zoom in on click

export default function Lightbox({ images, initialIndex = 0, onClose }) {
  const [activeIndex, setActiveIndex]   = useState(initialIndex)
  const [isZoomed, setIsZoomed]         = useState(false)
  const [position, setPosition]         = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging]     = useState(false)
  const [dragStart, setDragStart]       = useState({ x: 0, y: 0 })
  const [positionStart, setPositionStart] = useState({ x: 0, y: 0 })
  const imageRef                        = useRef(null)
  const containerRef                    = useRef(null)

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') handlePrev()
      if (e.key === 'ArrowRight') handleNext()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [activeIndex])

  // Lock body scroll while lightbox is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  // Reset zoom when switching images
  const resetZoom = useCallback(() => {
    setIsZoomed(false)
    setPosition({ x: 0, y: 0 })
  }, [])

  const handlePrev = useCallback(() => {
    resetZoom()
    setActiveIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    )
  }, [images.length, resetZoom])

  const handleNext = useCallback(() => {
    resetZoom()
    setActiveIndex((prev) => (prev + 1) % images.length)
  }, [images.length, resetZoom])

  // Click on image — zoom in to clicked spot, or zoom out if already zoomed
  const handleImageClick = useCallback((e) => {
    if (isDragging) return  // don't toggle zoom if user was dragging

    if (isZoomed) {
      resetZoom()
      return
    }

    // Calculate click position relative to image center
    const rect = imageRef.current.getBoundingClientRect()
    const clickX = e.clientX - rect.left - rect.width / 2
    const clickY = e.clientY - rect.top - rect.height / 2

    // Pan to clicked spot (inverted — we move image opposite to click)
    setPosition({
      x: -clickX * (ZOOM_SCALE - 1) / ZOOM_SCALE,
      y: -clickY * (ZOOM_SCALE - 1) / ZOOM_SCALE,
    })
    setIsZoomed(true)
  }, [isZoomed, isDragging, resetZoom])

  // Drag to pan when zoomed
  const handleMouseDown = useCallback((e) => {
    if (!isZoomed) return
    e.preventDefault()
    setIsDragging(false)
    setDragStart({ x: e.clientX, y: e.clientY })
    setPositionStart({ ...position })
  }, [isZoomed, position])

  const handleMouseMove = useCallback((e) => {
    if (!isZoomed) return
    if (e.buttons !== 1) return  // only when left button held

    const deltaX = e.clientX - dragStart.x
    const deltaY = e.clientY - dragStart.y

    // Mark as dragging if moved more than 3px
    if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) {
      setIsDragging(true)
    }

    setPosition({
      x: positionStart.x + deltaX / ZOOM_SCALE,
      y: positionStart.y + deltaY / ZOOM_SCALE,
    })
  }, [isZoomed, dragStart, positionStart])

  const handleMouseUp = useCallback(() => {
    setTimeout(() => setIsDragging(false), 50)
  }, [])

  // Touch support — pinch-to-zoom handled via touch events
  const handleTouchStart = useCallback((e) => {
    if (!isZoomed) return
    if (e.touches.length === 1) {
      setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY })
      setPositionStart({ ...position })
    }
  }, [isZoomed, position])

  const handleTouchMove = useCallback((e) => {
    if (!isZoomed || e.touches.length !== 1) return
    e.preventDefault()
    const deltaX = e.touches[0].clientX - dragStart.x
    const deltaY = e.touches[0].clientY - dragStart.y
    setPosition({
      x: positionStart.x + deltaX / ZOOM_SCALE,
      y: positionStart.y + deltaY / ZOOM_SCALE,
    })
  }, [isZoomed, dragStart, positionStart])

  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] bg-brand-black/98
                 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
    >

      {/* ── Top bar ── */}
      <div className="flex items-center justify-between
                      px-4 lg:px-8 py-4 shrink-0
                      border-b border-border-subtle">

        {/* Image counter */}
        <span className="text-xs tracking-widest uppercase text-text-muted">
          {activeIndex + 1} / {images.length}
        </span>

        {/* Zoom indicator */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] tracking-widest uppercase
                           text-text-muted hidden sm:block">
            {isZoomed ? 'Click to zoom out · Drag to pan' : 'Click image to zoom'}
          </span>
          <div className={cn(
            'flex items-center gap-1 px-2 py-1 text-[10px]',
            'tracking-widest uppercase border',
            isZoomed
              ? 'border-brand-orange text-brand-orange'
              : 'border-border-default text-text-muted'
          )}>
            {isZoomed
              ? <><ZoomOut size={10} /> Zoomed</>
              : <><ZoomIn size={10} /> Click to zoom</>
            }
          </div>
        </div>

        {/* Close */}
        <button
          onClick={onClose}
          className="text-text-secondary hover:text-brand-white
                     transition-colors duration-150 p-2"
          aria-label="Close lightbox"
        >
          <X size={20} strokeWidth={1.5} />
        </button>
      </div>

      {/* ── Main image area ── */}
      <div
        ref={containerRef}
        className={cn(
          'flex-1 relative overflow-hidden flex items-center justify-center',
          isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
        )}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
      >
        <AnimatePresence mode="wait">
          <m.div
            key={activeIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full h-full flex items-center justify-center"
          >
            <m.img
              ref={imageRef}
              src={images[activeIndex]}
              alt={`Product image ${activeIndex + 1}`}
              animate={{
                scale: isZoomed ? ZOOM_SCALE : 1,
                x: isZoomed ? position.x : 0,
                y: isZoomed ? position.y : 0,
              }}
              transition={isDragging
                ? { duration: 0 }  // instant while dragging
                : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
              }
              onClick={handleImageClick}
              onMouseDown={handleMouseDown}
              draggable={false}
              className="max-w-full max-h-full object-contain
                         select-none"
              style={{ maxHeight: 'calc(100vh - 200px)' }}
            />
          </m.div>
        </AnimatePresence>

        {/* Prev arrow */}
        {images.length > 1 && (
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2
                       w-10 h-10 flex items-center justify-center
                       bg-brand-black/60 backdrop-blur-sm
                       border border-border-default
                       text-brand-white hover:text-brand-orange
                       hover:border-brand-orange
                       transition-colors duration-150 z-10"
            aria-label="Previous image"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>
        )}

        {/* Next arrow */}
        {images.length > 1 && (
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2
                       w-10 h-10 flex items-center justify-center
                       bg-brand-black/60 backdrop-blur-sm
                       border border-border-default
                       text-brand-white hover:text-brand-orange
                       hover:border-brand-orange
                       transition-colors duration-150 z-10"
            aria-label="Next image"
          >
            <ChevronRight size={18} strokeWidth={1.5} />
          </button>
        )}
      </div>

      {/* ── Thumbnail strip ── */}
      <div className="shrink-0 px-4 py-4 border-t border-border-subtle
                      flex items-center justify-center gap-2
                      overflow-x-auto scrollbar-none">
        {images.map((src, index) => (
          <button
            key={index}
            onClick={() => {
              resetZoom()
              setActiveIndex(index)
            }}
            className={cn(
              'shrink-0 w-14 h-14 overflow-hidden',
              'transition-all duration-150',
              activeIndex === index
                ? 'ring-2 ring-brand-orange ring-offset-1 ring-offset-brand-black'
                : 'opacity-40 hover:opacity-70'
            )}
            aria-label={`View image ${index + 1}`}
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

    </m.div>
  )
}