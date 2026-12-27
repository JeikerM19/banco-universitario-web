import Button from '../../../components/ui/Button'
import { BANKING_LINKS } from '../../../data/institutionalData'

const BANNER_GRADIENT = {
  backgroundImage:
    'linear-gradient(171deg, #002d30 0%, #085f63 60%, #087075 100%)',
}

/**
 * Banda CTA inferior full-bleed de la vista de Servicios (/servicios).
 * Reutiliza `Button` con enlaces hacia `/login` y `/registro`.
 */
export default function ServicesCtaBanner() {
  return (
    <section
      aria-labelledby="services-cta-title"
      className="w-full bg-brand-primary text-white"
      style={BANNER_GRADIENT}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-8 md:py-14 lg:min-h-[220px] lg:px-12">
        <div className="flex max-w-[620px] flex-col gap-3 md:gap-4">
          <h2
            id="services-cta-title"
            className="text-2xl leading-8 font-medium text-white md:text-[32px] md:leading-[40px]"
          >
            ¿Listo para operar en línea?
          </h2>
          <p className="text-base leading-6 text-surface-mint">
            Inicia sesión en la banca electrónica y gestiona tus recursos desde
            cualquier dispositivo.
          </p>
        </div>

        <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <Button
            variant="inverse"
            to={BANKING_LINKS.login}
            className="w-full sm:w-auto sm:min-w-[156px]"
          >
            Iniciar sesión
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
    </section>
  )
}
