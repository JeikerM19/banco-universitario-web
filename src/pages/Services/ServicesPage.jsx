import ServicesCtaBanner from './components/ServicesCtaBanner'
import ServicesGrid from './components/ServicesGrid'
import ServicesHero from './components/ServicesHero'

const CATALOG_SECTION_ID = 'services-catalog'

/**
 * Vista institucional de Servicios (/servicios).
 * Compone el Hero, el grid con los 5 servicios oficiales y la banda CTA inferior.
 */
export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      <ServicesHero catalogId={CATALOG_SECTION_ID} />
      <ServicesGrid catalogId={CATALOG_SECTION_ID} />
      <ServicesCtaBanner />
    </div>
  )
}
