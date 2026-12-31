import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

/**
 * Tarjeta reutilizable de servicio institucional del Banco Universitario.
 * Soporta variante destacada (`featured`) y diseño con fotografía (`imageSrc`).
 */
export default function ServiceCard({
  service,
  icon: Icon,
  featured = false,
  imageSrc,
  imageAlt = '',
  ctaLabel = 'Ver servicio',
  className = '',
}) {
  const { title, summary, description, channelLabel, ctaRoute } = service
  const displayDescription = summary ?? description
  const isFeatured = Boolean(featured)
  const hasImage = Boolean(imageSrc)

  const cardSurfaceClass = isFeatured
    ? 'bg-brand-primary border border-brand-primary text-white hover:border-brand-secondary/60'
    : 'bg-brand-background border border-brand-primary/14 text-brand-primary hover:border-brand-primary/35'

  const iconCircleClass = isFeatured
    ? 'bg-brand-secondary/30 text-white'
    : 'bg-brand-secondary/30 text-brand-primary/25'

  const channelTextClass = isFeatured
    ? 'text-brand-secondary/80'
    : 'text-brand-primary/85'

  const iconStrokeWidth = isFeatured ? 1.75 : 1.5
  const arrowStrokeWidth = isFeatured ? 2 : 1.5

  const titleClass = isFeatured ? 'text-white' : 'text-brand-primary'
  const descriptionClass = isFeatured
    ? 'text-border-light'
    : 'text-text-secondary'

  const linkTextClass = isFeatured
    ? 'text-white/90 hover:text-white focus-visible:outline-white'
    : 'text-brand-primary/90 hover:text-brand-primary focus-visible:outline-brand-primary'

  const layoutClass = hasImage
    ? 'flex-col lg:flex-row'
    : 'flex-col justify-between'

  return (
    <article
      className={`flex h-full gap-6 rounded-brand-24 p-6 transition-colors duration-200 lg:min-h-[298px] ${layoutClass} ${cardSurfaceClass} ${className}`.trim()}
    >
      {hasImage && (
        <div className="h-52 w-full shrink-0 overflow-hidden rounded-brand-20 sm:h-60 lg:h-auto lg:min-h-[248px] lg:w-[420px]">
          <img
            src={imageSrc}
            alt={imageAlt || title}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            {Icon && (
              <span
                aria-hidden="true"
                className={`flex size-9 shrink-0 items-center justify-center rounded-full ${iconCircleClass}`}
              >
                <Icon size={18} strokeWidth={iconStrokeWidth} />
              </span>
            )}
            <span className={`text-sm leading-5 font-normal ${channelTextClass}`}>
              {channelLabel}
            </span>
          </div>

          <h3 className={`text-xl leading-7 font-normal md:text-2xl md:leading-8 ${titleClass}`}>
            {title}
          </h3>

          <p className={`text-sm leading-5 md:text-base md:leading-6 ${descriptionClass}`}>
            {displayDescription}
          </p>
        </div>

        <Link
          to={ctaRoute}
          aria-label={`${ctaLabel}: ${title}`}
          className={`group inline-flex min-h-11 w-fit items-center gap-3 rounded-brand-8 text-sm leading-5 font-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${linkTextClass}`}
        >
          <span
            aria-hidden="true"
            className={`flex size-7 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none ${iconCircleClass}`}
          >
            <ArrowRight size={14} strokeWidth={arrowStrokeWidth} />
          </span>
          <span>{ctaLabel}</span>
        </Link>
      </div>
    </article>
  )
}
