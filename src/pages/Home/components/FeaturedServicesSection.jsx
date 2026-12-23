import { ArrowLeftRight, ArrowRight, Award, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../../../components/ui/Button'
import { SERVICES } from '../../../data/institutionalData'
import BrandIsotype from './BrandIsotype'

const FEATURED_HIGHLIGHTS = [
  {
    serviceId: 'matricula',
    title: 'Se acerca la matrícula',
    description: 'Págala en línea, de manera rápida y sencilla, las 24 horas del día.',
    image: '/assets/photos/student-with-headphones.webp',
    imageAlt: 'Estudiante concentrado frente a su computadora con audífonos',
    Icon: GraduationCap,
  },
  {
    serviceId: 'becas',
    title: 'Te depositaron la beca',
    description: 'Cóbrala de manera sencilla y eficiente en cualquiera de nuestras sucursales.',
    image: '/assets/photos/student-using-phone.webp',
    imageAlt: 'Estudiante sonriendo mientras revisa su teléfono móvil',
    Icon: Award,
  },
  {
    serviceId: 'transferencias',
    title: 'Le debes a un compañero',
    description: 'Transfiere a otros estudiantes sin comisión, de manera rápida, segura y eficiente.',
    image: '/assets/photos/students-checking-phone.webp',
    imageAlt: 'Dos estudiantes compartiendo y revisando sus teléfonos en clase',
    Icon: ArrowLeftRight,
  },
]

const SERVICES_BY_ID = Object.fromEntries(SERVICES.map((service) => [service.id, service]))

/**
 * Sección "En tu día a día" con los 3 servicios destacados (enlaces a /servicios).
 */
export default function FeaturedServicesSection() {
  return (
    <section
      aria-labelledby="featured-services-heading"
      className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:px-12 lg:py-20"
    >
      <p className="text-xs leading-4 tracking-[0.06em] text-brand-primary/80 uppercase">
        En tu día a día
      </p>
      <h2
        id="featured-services-heading"
        className="mt-2 max-w-2xl text-[26px] leading-8 font-normal text-brand-primary md:text-[32px] md:leading-10 lg:text-[40px] lg:leading-[1.2]"
      >
        Un banco que entiende tu semana
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 md:grid-cols-2 lg:grid-cols-3">
        {FEATURED_HIGHLIGHTS.map(({ serviceId, title, description, image, imageAlt, Icon }) => {
          const service = SERVICES_BY_ID[serviceId]
          const isOnline = service.channel === 'online'
          return (
            <article
              key={serviceId}
              className="group flex flex-col overflow-hidden rounded-brand-20 border border-surface-mint bg-brand-background shadow-sm transition-shadow duration-200 hover:shadow-md md:last:col-span-2 md:last:mx-auto md:last:w-full md:last:max-w-lg lg:last:col-span-1 lg:last:max-w-none"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-soft">
                <img
                  src={image}
                  alt={imageAlt}
                  className="size-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-brand-primary/35 to-transparent"
                />
              </div>

              <div className="relative -mt-6 ml-6 flex h-12 w-14 items-center justify-center drop-shadow-sm">
                <BrandIsotype className="absolute inset-0 size-full text-surface-mint" />
                <Icon size={20} aria-hidden="true" className="relative text-brand-primary" />
              </div>

              <div className="flex flex-1 flex-col px-6 pt-4 pb-6">
                <h3 className="text-xl leading-7 font-normal text-brand-primary lg:text-2xl lg:leading-8">
                  {title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-5 text-brand-primary/80">
                  {description}
                </p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-surface-mint pt-4">
                  <Link
                    to="/servicios"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-brand-8 text-sm leading-5 font-medium text-brand-primary/90 transition-colors hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary lg:min-h-7"
                  >
                    <span>{service.shortTitle}</span>
                    <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <span
                    className={`rounded-brand-pill px-3 py-1 text-xs leading-4 whitespace-nowrap ${
                      isOnline
                        ? 'bg-surface-mint text-brand-primary'
                        : 'bg-surface-soft text-brand-primary/85 ring-1 ring-border-light/70'
                    }`}
                  >
                    {service.channelLabel}
                  </span>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="max-w-xl text-sm leading-5 text-brand-primary/80">
          También: depósitos y retiros en efectivo en cualquiera de nuestras sucursales.
        </p>
        <Button to="/servicios" variant="secondary" className="w-full sm:w-auto">
          Ver todos los servicios
          <ArrowRight size={16} aria-hidden="true" />
        </Button>
      </div>
    </section>
  )
}
