import RootLayout from '@/layouts/RootLayout'
import Hero from '@/features/hero/Hero'
import AnnouncementTicker from '@/features/ticker/AnnouncementTicker'
import ProductGrid from '@/features/products/ProductGrid'
import Lookbook from '@/features/lookbook/Lookbook'
import Testimonials from '@/features/testimonials/Testimonials'
import Newsletter from '@/features/newsletter/Newsletter'

export default function App() {
  return (
    <RootLayout>
      <Hero />
      <AnnouncementTicker />
      <ProductGrid />
      <Lookbook />
      <Testimonials />
      <Newsletter />
    </RootLayout>
  )
}