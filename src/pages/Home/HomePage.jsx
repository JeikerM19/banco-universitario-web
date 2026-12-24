import FeaturedServicesSection from './components/FeaturedServicesSection'
import HomeHero from './components/HomeHero'
import OnlineBankingCta from './components/OnlineBankingCta'
import QuickServicesStrip from './components/QuickServicesStrip'
import VisionAndMetricsSection from './components/VisionAndMetricsSection'

/**
 * Vista institucional de Inicio (/).
 * 100% estática (RNF-06) y modularizada por secciones fieles a 1_Inicio_Desktop 2.
 */
export default function HomePage() {
  return (
    <div className="overflow-x-hidden bg-brand-background">
      <HomeHero />
      <QuickServicesStrip />
      <FeaturedServicesSection />
      <VisionAndMetricsSection />
      <OnlineBankingCta />
    </div>
  )
}
