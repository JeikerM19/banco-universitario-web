import Button from '../../../components/ui/Button'
import { INSTITUTIONAL_METRICS } from '../../../data/institutionalData'
import BrandIsotype from './BrandIsotype'

/**
 * Bloque institucional con la franja de visión (5 años) y las 3 cifras oficiales.
 */
export default function VisionAndMetricsSection() {
  return (
    <section aria-labelledby="home-vision-heading" className="pt-4">
      {/* Tarjeta panorámica de visión */}
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
        <div className="relative flex min-h-[300px] items-center overflow-hidden rounded-brand-24 shadow-lg md:min-h-[360px] lg:min-h-[420px]">
          <img
            src="/assets/photos/graduation-cap-toss.webp"
            alt="Birretes universitarios lanzados al aire durante una graduación"
            className="absolute inset-0 size-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-brand-primary/95 via-brand-primary/75 to-brand-primary/35 md:via-brand-primary/80 md:to-brand-primary/20"
          />

          <div className="relative z-10 flex flex-col items-start px-6 py-12 md:px-12 lg:px-14">
            <div className="flex items-center gap-3">
              <BrandIsotype className="h-7 w-auto shrink-0 text-brand-secondary/90" />
              <span className="text-xs leading-4 tracking-[0.06em] text-white/90 uppercase">
                Nuestra visión
              </span>
            </div>

            <h2
              id="home-vision-heading"
              className="mt-5 max-w-lg text-[26px] leading-8 font-normal text-white md:text-[32px] md:leading-10 lg:text-[36px] lg:leading-[1.2]"
            >
              Comprometidos con la educación y el desarrollo social.
            </h2>

            <Button to="/nosotros" variant="inverse" className="mt-8 px-6">
              Conoce quiénes somos
            </Button>
          </div>
        </div>
      </div>

      {/* Franja de cifras institucionales */}
      <div className="mt-14 bg-surface-mint/65 md:mt-16 lg:mt-20">
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 lg:px-12 lg:py-14">
          <dl className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border-light/80">
            {INSTITUTIONAL_METRICS.map(({ value, label }) => (
              <div
                key={value}
                className="flex flex-col-reverse items-center text-center sm:items-start sm:px-6 sm:text-left sm:first:pl-0 sm:last:pr-0 lg:px-10"
              >
                <dt className="mt-2 max-w-[260px] text-sm leading-5 text-brand-primary/80">
                  {label}
                </dt>
                <dd className="text-4xl leading-tight font-normal tracking-tight text-brand-primary md:text-5xl lg:text-[64px] lg:leading-[1.06]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
