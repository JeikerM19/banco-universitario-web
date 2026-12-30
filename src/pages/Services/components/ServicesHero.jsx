import { GraduationCap } from 'lucide-react'
import Button from '../../../components/ui/Button'
import { BANKING_LINKS } from '../../../data/institutionalData'

/**
 * Encabezado Hero de la vista de Servicios (/servicios).
 * Mantiene el degradado institucional en todos los breakpoints y adapta su columna visual.
 */
export default function ServicesHero({ catalogId = 'services-catalog' }) {
  const handleScrollToCatalog = (event) => {
    const targetElement = document.getElementById(catalogId)
    if (!targetElement) return

    event.preventDefault()
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    targetElement.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <section
      aria-labelledby="services-hero-title"
      className="w-full overflow-x-clip bg-linear-to-r from-brand-primary to-brand-primary-hover text-white"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 py-12 md:px-8 md:py-14 lg:min-h-[420px] lg:grid-cols-2 lg:gap-12 lg:px-12 lg:py-0">
        <div className="flex flex-col items-start gap-5 lg:max-w-[560px] lg:py-10">
          <div className="inline-flex items-center gap-2.5 rounded-brand-pill border border-white/15 bg-white/10 px-3.5 py-2 text-xs leading-4 font-normal tracking-wide text-white/90 uppercase sm:text-sm sm:leading-5 sm:normal-case sm:tracking-normal">
            <GraduationCap
              size={16}
              aria-hidden="true"
              className="shrink-0 text-brand-secondary/60"
            />
            <span>PRODUCTOS Y SERVICIOS</span>
          </div>

          <h1
            id="services-hero-title"
            className="text-[28px] leading-[34px] font-normal text-white md:text-4xl md:leading-[44px] lg:text-[40px] lg:leading-[48px]"
          >
            Servicios diseñados para universitarios
          </h1>

          <p className="text-base leading-6 text-white/90 md:text-lg md:leading-7 lg:text-xl lg:leading-[30px]">
            Conoce el catálogo completo de los 5 servicios oficiales que Banco
            Universitario pone a tu disposición tanto en nuestra plataforma
            digital como en nuestra red de agencias presenciales.
          </p>

          <div className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <Button
              variant="inverse"
              href={`#${catalogId}`}
              onClick={handleScrollToCatalog}
              className="w-full sm:w-auto sm:min-w-[148px]"
            >
              Ver servicios
            </Button>
            <Button
              variant="onBrand"
              to={BANKING_LINKS.register}
              className="w-full sm:w-auto sm:min-w-[150px]"
            >
              Abrir cuenta
            </Button>
          </div>
        </div>

        <div className="relative h-60 w-full overflow-hidden rounded-brand-24 sm:h-72 md:h-80 lg:h-[420px]">
          <img
            src="/assets/photos/students-in-discussion.webp"
            alt="Estudiantes universitarios conversando y utilizando dispositivos en equipo"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-r from-brand-primary/70 via-brand-primary/90 to-brand-primary opacity-15"
          />
        </div>
      </div>
    </section>
  )
}
