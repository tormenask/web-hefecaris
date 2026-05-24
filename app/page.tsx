import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/hero-section'
import { CollectionsSection } from '@/components/collections-section'
import { ProductsSection } from '@/components/products-section'
import { PerfumesSection } from '@/components/perfumes-section'
import { EditorialBanner } from '@/components/editorial-banner'
import { TestimonialsSection } from '@/components/testimonials-section'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <CollectionsSection />
      <ProductsSection />
      <PerfumesSection />
      <EditorialBanner />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}
