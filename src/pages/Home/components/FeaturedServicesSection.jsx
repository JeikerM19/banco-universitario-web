import { ArrowLeftRight, ArrowRight, Award, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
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
 * Sección "En tu día a día" con los 3 servicios destacados (1281:3594).
 */
export default function FeaturedServicesSection() {
  return (
    <section
      aria-labelledby="featured-services-heading"
      className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:px-12 lg:py-20"
    >
      <p className="text-xs leading-4 font-normal tracking-[0.04em] text-brand-primary/80 uppercase">
        En tu día a día
      </p>
      <h2
        id="featured-services-heading"
        className="mt-2 max-w-2xl text-[26px] leading-8 font-normal text-brand-primary md:text-[32px] md:leading-10 lg:text-[40px] lg:leading-[48px]"
      >
        Un banco que entiende tu semana
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 md:grid-cols-2 lg:grid-cols-3">
        {FEATURED_HIGHLIGHTS.map(({ serviceId, title, description, image, imageAlt, Icon }) => {
          const service = SERVICES_BY_ID[serviceId]
          return (
            <article
              key={serviceId}
              className="group flex flex-col overflow-hidden rounded-brand-20 border border-surface-mint bg-brand-background shadow-[0_4px_16px_rgba(8,95,99,0.04)] transition-shadow duration-200 hover:shadow-md md:last:col-span-2 md:last:mx-auto md:last:w-full md:last:max-w-lg lg:last:col-span-1 lg:last:max-w-none"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-soft">
                <img
                  src={image}
                  alt={imageAlt}
                  className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-brand-primary/30 to-transparent"
                />
              </div>

              {/* Chip isotipo con halo blanco oficial (1281:3608) */}
              <div className="relative -mt-8 ml-5 flex h-[60px] w-[72px] items-center justify-center">
                <BrandIsotype className="absolute inset-0 size-full text-brand-background" />
                <BrandIsotype className="relative h-[46px] w-[56px] text-brand-secondary/30" />
                <Icon
                  size={18}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="absolute mt-1 text-brand-primary/35"
                />
              </div>

              <div className="flex flex-1 flex-col px-6 pt-3 pb-5">
                <h3 className="text-xl leading-7 font-normal text-brand-primary lg:text-2xl lg:leading-8">
                  {title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-5 font-normal text-brand-primary/80">
                  {description}
                </p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-surface-mint pt-4">
                  <Link
                    to="/servicios"
                    className="inline-flex min-h-11 items-center gap-2 rounded-brand-8 text-sm leading-5 font-normal text-brand-primary/80 transition-colors hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary lg:min-h-7"
                  >
                    <span>{service.shortTitle}</span>
                    <ArrowRight
                      size={14}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="text-brand-primary/25 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-primary/60"
                    />
                  </Link>
                  <span className="rounded-brand-pill bg-brand-secondary/25 px-3 py-1 text-xs leading-4 font-normal whitespace-nowrap text-brand-primary/80">
                    {service.channelLabel}
                  </span>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="max-w-xl text-sm leading-5 font-normal text-brand-primary/80">
          También: depósitos y retiros en efectivo en cualquiera de nuestras sucursales.
        </p>
        <Link
          to="/servicios"
          className="inline-flex min-h-11 items-center gap-2 rounded-brand-8 text-sm leading-5 font-normal whitespace-nowrap text-brand-primary/80 transition-colors hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary sm:min-h-7"
        >
          <span>Ver todos los servicios</span>
          <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" className="text-brand-primary/35" />
        </Link>
      </div>
    </section>
  )
}
