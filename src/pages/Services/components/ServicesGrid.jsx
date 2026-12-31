import { ArrowDownLeft, CreditCard, RefreshCw, Wallet } from 'lucide-react'
import ServiceCard from '../../../components/ui/ServiceCard'
import { SERVICES } from '../../../data/institutionalData'

const SERVICE_ICONS = {
  transferencias: RefreshCw,
  matricula: CreditCard,
  depositos: Wallet,
  retiros: ArrowDownLeft,
  becas: Wallet,
}

const SERVICE_MEDIA = {
  becas: {
    src: '/assets/photos/student-using-phone.webp',
    alt: 'Estudiante universitaria sonriendo mientras consulta su teléfono móvil',
  },
}

/**
 * Grid responsive con los 5 servicios oficiales de `institutionalData.js`.
 * 1 columna en móvil, 2 columnas en tablet/desktop y tarjeta de becas a ancho completo.
 */
export default function ServicesGrid({ catalogId = 'services-catalog' }) {
  return (
    <section
      id={catalogId}
      aria-labelledby="services-catalog-title"
      className="scroll-mt-24 bg-brand-background py-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
        <h2 id="services-catalog-title" className="sr-only">
          Catálogo de los 5 servicios oficiales
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service) => {
            const media = SERVICE_MEDIA[service.id]
            const isWideCard = Boolean(media)

            return (
              <ServiceCard
                key={service.id}
                service={service}
                icon={SERVICE_ICONS[service.id]}
                featured={service.featured}
                imageSrc={media?.src}
                imageAlt={media?.alt}
                className={isWideCard ? 'md:col-span-2' : ''}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}
