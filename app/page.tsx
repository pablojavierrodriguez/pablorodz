import { Navigation } from '@/components/navigation'
import { Hero } from '@/components/hero'
import { SelectedWorkSection } from '@/components/selected-work-section'
import { ChronicleSection } from '@/components/chronicle-section'
import { ContactSection } from '@/components/contact-section'
import { Footer } from '@/components/footer'
import { ScrollToTop } from '@/components/scroll-to-top'
import { CommandPalette } from '@/components/command-palette'
import { SiteSpecsModal } from '@/components/site-specs-modal'

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="flex-1">
        <Hero />
        <SelectedWorkSection />
        <ChronicleSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
      <CommandPalette />
      <SiteSpecsModal />
    </>
  )
}
