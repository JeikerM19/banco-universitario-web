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

const SERVICE_DESCRIPTIONS = {
  transferencias:
    'El Banco Universitario ofrece un servicio de transferencias sin costo alguno, con el objetivo de facilitar el intercambio de dinero de manera rápida, segura y eficiente entre la comunidad estudiantil.',
  matricula:
    'Permite a los estudiantes universitarios pagar sus matrículas de manera rápida y sencilla. Servicio en línea disponible las 24 horas del día, los 7 días de la semana con comprobante descargable.',
  depositos:
    'Permite a los estudiantes realizar depósitos en efectivo de manera sencilla y cómoda en cualquiera de sus sucursales. Disponible 24/7 para que dispongas de tus recursos en cualquier momento.',
  retiros:
    'Realiza retiros de manera rápida y segura en cualquiera de las agencias del banco, con la total tranquilidad de que tus fondos están debidamente protegidos y asegurados.',
  becas:
    'Permite a los estudiantes universitarios cobrar sus asignaciones y becas de manera eficiente. Disponible en cualquiera de nuestras sucursales para acceder a los fondos de manera oportuna y directa.',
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
            const cardService = {
              ...service,
              description: SERVICE_DESCRIPTIONS[service.id] ?? service.description,
            }

            return (
              <ServiceCard
                key={service.id}
                service={cardService}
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
