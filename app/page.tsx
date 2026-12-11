import { Navigation } from '@/components/navigation'
import { Hero } from '@/components/hero'
import { CaseStudiesSection } from '@/components/case-studies-section'
import { EngineeringSection } from '@/components/engineering-section'
import { ChronicleSection } from '@/components/chronicle-section'
import { PrinciplesSection } from '@/components/principles-section'
import { ContactSection } from '@/components/contact-section'
import { Footer } from '@/components/footer'
import { ScrollToTop } from '@/components/scroll-to-top'

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="flex-1">
        <Hero />
        <CaseStudiesSection />
        <EngineeringSection />
        <ChronicleSection />
        <PrinciplesSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
