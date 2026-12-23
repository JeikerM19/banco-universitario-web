import Button from '../../../components/ui/Button'
import { BANKING_LINKS } from '../../../data/institutionalData'
import BrandIsotype from './BrandIsotype'

/**
 * Banda CTA final hacia /login y /registro fiel a 1_Inicio_Desktop 2.
 */
export default function OnlineBankingCta() {
  return (
    <section
      aria-labelledby="online-banking-cta-heading"
      className="mx-auto max-w-7xl px-5 py-14 md:px-8 lg:px-12 lg:py-20"
    >
      <div className="relative overflow-hidden rounded-brand-24 bg-brand-primary px-6 py-10 text-white shadow-lg md:px-12 md:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-16 lg:py-14">
        {/* Formas decorativas sutiles a la derecha */}
        <BrandIsotype className="pointer-events-none absolute -right-14 -bottom-16 hidden w-64 text-brand-secondary/15 md:block lg:w-72" />
        <BrandIsotype className="pointer-events-none absolute -top-12 right-16 hidden w-40 -rotate-12 text-white/10 lg:block" />

        <div className="relative z-10">
          <h2
            id="online-banking-cta-heading"
            className="text-[26px] leading-8 font-normal text-white md:text-[32px] md:leading-10"
          >
            Banca en línea
          </h2>
          <p className="mt-2.5 max-w-lg text-base leading-6 text-white/85">
            Consulta tu saldo, revisa tus movimientos, transfiere y administra tus contactos.
          </p>
        </div>

        <div className="relative z-10 mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-3.5 lg:mt-0 lg:shrink-0">
          <Button
            to={BANKING_LINKS.login}
            variant="inverse"
            className="w-full min-w-[168px] sm:w-auto"
          >
            Iniciar sesión
          </Button>
          <Button
            to={BANKING_LINKS.register}
            variant="onBrand"
            className="w-full min-w-[168px] sm:w-auto"
          >
            Abrir cuenta
          </Button>
        </div>
      </div>
    </section>
  )
}
