import { LazyMotion, domAnimation } from 'framer-motion'
import { useLenis } from '@/hooks/useLenis'
import Navbar from '@/components/common/Navbar'
import Footer from '@/components/common/Footer'
import CartDrawer from '@/components/common/CartDrawer'
import QuickViewModal from '@/components/common/QuickViewModal'

export default function RootLayout({ children }) {
  useLenis()

  return (
    <LazyMotion features={domAnimation} strict>
      <div className="min-h-screen bg-brand-black text-text-primary">
        <Navbar />
        <main>
          {children}
        </main>
        <CartDrawer />
        <QuickViewModal />
        <Footer />
      </div>
    </LazyMotion>
  )
}