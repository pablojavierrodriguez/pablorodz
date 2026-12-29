import { Navigation } from '@/components/navigation'
import { Hero } from '@/components/hero'
import { SelectedWorkSection } from '@/components/selected-work-section'
import { ChronicleSection } from '@/components/chronicle-section'
import { ContactSection } from '@/components/contact-section'
import { Footer } from '@/components/footer'
import { ScrollToTop } from '@/components/scroll-to-top'
import { CommandPalette } from '@/components/command-palette'
import { SiteSpecsModal } from '@/components/site-specs-modal'
import { ProductXRayModal } from '@/components/product-xray-modal'
import { ConsoleEasterEgg } from '@/components/console-easter-egg'

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-3 focus:py-2 focus:rounded-md focus:bg-inverse focus:text-ink-inverse focus:font-mono focus:text-xs"
      >
        Skip to main content
      </a>
      <Navigation />
      <main id="main-content" className="flex-1">
        <Hero />
        <SelectedWorkSection />
        <ChronicleSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
      <CommandPalette />
      <SiteSpecsModal />
      <ProductXRayModal />
      <ConsoleEasterEgg />
    </>
  )
}
