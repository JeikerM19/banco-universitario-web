import { BANK_INFO } from '../../data/institutionalData'

/**
 * Vista institucional de Inicio (/).
 * 100% estática (RNF-06) y modularizada por secciones fieles a 1_Inicio_Desktop 2.
 */
export default function HomePage() {
  return (
    <div className="overflow-x-hidden bg-brand-background">
      {/* Las secciones se integran de forma incremental según el plan de commits de BU-39 */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:px-12">
        <p className="text-sm font-medium text-brand-primary">{BANK_INFO.name}</p>
        <h1 className="mt-2 text-3xl font-normal text-brand-primary md:text-4xl">
          {BANK_INFO.tagline}
        </h1>
      </section>
    </div>
  )
}
