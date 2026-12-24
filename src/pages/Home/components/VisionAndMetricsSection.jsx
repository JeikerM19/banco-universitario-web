import Button from '../../../components/ui/Button'
import { INSTITUTIONAL_METRICS } from '../../../data/institutionalData'
import BrandIsotype from './BrandIsotype'

/**
 * Bloque institucional con la franja de visión (1281:3690) y las 3 cifras oficiales.
 */
export default function VisionAndMetricsSection() {
  return (
    <section aria-labelledby="home-vision-heading" className="pt-4">
      {/* Tarjeta panorámica de visión */}
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
        <div className="relative flex min-h-[300px] items-center overflow-hidden rounded-brand-24 shadow-[0_8px_28px_rgba(8,95,99,0.08)] md:min-h-[360px] lg:min-h-[420px]">
          <img
            src="/assets/photos/graduation-cap-toss.webp"
            alt="Birretes universitarios lanzados al aire durante una graduación"
            className="absolute inset-0 size-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-brand-primary from-0% via-brand-primary/75 via-55% to-transparent md:via-brand-primary/85 md:via-40% md:to-75%"
          />

          <div className="relative z-10 flex flex-col items-start px-6 py-12 md:px-12 lg:px-14">
            <div className="flex items-center gap-3">
              <BrandIsotype className="w-9 shrink-0 text-brand-secondary/45" />
              <span className="text-xs leading-4 font-normal tracking-[0.04em] text-white/85 uppercase">
                Nuestra visión
              </span>
            </div>

            <h2
              id="home-vision-heading"
              className="mt-5 max-w-xl text-[26px] leading-8 font-normal text-white md:text-[32px] md:leading-[40px]"
            >
              Comprometidos con la educación
              <br className="hidden sm:block" /> y el desarrollo social.
            </h2>

            <Button to="/nosotros" variant="inverse" className="mt-8">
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
                className="flex flex-col-reverse items-center text-center sm:items-start sm:justify-end sm:px-6 sm:text-left sm:first:pl-0 sm:last:pr-0 lg:px-10"
              >
                <dt className="mt-2 max-w-[260px] text-sm leading-5 font-normal text-brand-primary/80">
                  {label}
                </dt>
                <dd className="text-4xl leading-tight font-normal tracking-tight text-brand-primary md:text-5xl lg:text-[64px] lg:leading-[68px]">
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
