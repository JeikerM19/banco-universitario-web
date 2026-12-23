import HomeHero from './components/HomeHero'

/**
 * Vista institucional de Inicio (/).
 * 100% estática (RNF-06) y modularizada por secciones fieles a 1_Inicio_Desktop 2.
 */
export default function HomePage() {
  return (
    <div className="overflow-x-hidden bg-brand-background">
      <HomeHero />
    </div>
  )
}
