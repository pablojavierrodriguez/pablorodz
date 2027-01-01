import { Navigation } from '@/components/navigation'
import { SkipLink } from '@/components/skip-link'
import { Hero } from '@/components/hero'
import { SelectedWorkSection } from '@/components/selected-work-section'
import { ChronicleSection } from '@/components/chronicle-section'
import { ContactSection } from '@/components/contact-section'
import { Footer } from '@/components/footer'
import { ScrollToTop } from '@/components/scroll-to-top'
import { CommandPalette } from '@/components/command-palette'
import { SiteSpecsModal } from '@/components/site-specs-modal'
import { ProductXRayModal } from '@/components/product-xray-modal'
import { AgentConnectModal } from '@/components/agent-connect-modal'
import { ConsoleEasterEgg } from '@/components/console-easter-egg'

export default function Home() {
  return (
    <>
      <SkipLink />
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
      <AgentConnectModal />
      <ConsoleEasterEgg />
    </>
  )
}
