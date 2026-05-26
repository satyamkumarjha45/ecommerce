import { m } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { staggerItem } from '@/utils/animations'

export default function HeroCTA() {

  const handleShopNow = () => {
    const target = document.querySelector('#products')
    if (!target) return

    // Use Lenis for smooth programmatic scroll if available
    // Falls back to native scrollIntoView if Lenis isn't ready
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: -80, duration: 1.4 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleExplore = () => {
    const target = document.querySelector('#lookbook')
    if (!target) return
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: -80, duration: 1.4 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <m.div
      variants={staggerItem}
      className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-10"
    >
      <Button
        variant="primary"
        size="lg"
        onClick={handleShopNow}
        className="uppercase tracking-widest"
      >
        Shop the drop
      </Button>

      <button
        onClick={handleExplore}
        className="flex items-center gap-2 text-sm tracking-widest uppercase
                   text-text-secondary hover:text-brand-white
                   transition-colors duration-150 group"
      >
        Explore lookbook
        <ArrowDown
          size={14}
          className="group-hover:translate-y-1 transition-transform duration-200"
        />
      </button>
    </m.div>
  )
}