import Button from '../../../components/ui/Button'
import { BANKING_LINKS, BANK_INFO } from '../../../data/institutionalData'
import BrandIsotype, { ISOTYPE_PATH } from './BrandIsotype'
import OnlineBankingMockup, { TransferNotificationCard } from './OnlineBankingMockup'

const HERO_DESCRIPTION = `${BANK_INFO.mission.split('. ')[0]}.`

/**
 * Sección Hero principal fiel a 1_Inicio_Desktop 2 y adaptable a 390px, 768px y 1440px.
 */
export default function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative overflow-hidden bg-gradient-to-br from-brand-primary via-brand-primary to-brand-primary-hover text-white"
    >
      {/* Formas decorativas sutiles en el fondo */}
      <BrandIsotype className="pointer-events-none absolute -top-12 -right-24 hidden w-[520px] text-white/5 lg:block" />
      <BrandIsotype className="pointer-events-none absolute right-[28%] -bottom-24 hidden w-[340px] -rotate-12 text-brand-secondary/10 lg:block" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 pt-10 pb-14 md:px-8 md:pt-12 md:pb-16 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pt-8 lg:pb-24">
        {/* Columna izquierda: texto y CTAs */}
        <div className="flex flex-col items-start lg:col-span-5 lg:pr-2">
          <p className="text-xs leading-4 font-normal tracking-[0.06em] text-white/85 uppercase">
            {BANK_INFO.name} · {BANK_INFO.yearsInMarket} años en el mercado
          </p>

          <h1
            id="home-hero-heading"
            className="mt-4 max-w-md text-[32px] leading-[1.18] font-normal text-white md:text-[38px] lg:text-[42px] lg:leading-[1.14]"
          >
            Finanzas ágiles para tu vida{' '}
            <span className="text-brand-secondary">universitaria.</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-6 text-white/85">
            {HERO_DESCRIPTION}
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <Button
              to={BANKING_LINKS.login}
              variant="inverse"
              className="w-full px-6 sm:w-auto"
            >
              Ir a la banca en línea
            </Button>
            <Button
              to="/servicios"
              variant="onBrand"
              className="w-full px-6 sm:w-auto"
            >
              Conocer servicios
            </Button>
          </div>
        </div>

        {/* Columna derecha: fotografía con forma de isotipo y tarjetas de banca */}
        <div className="relative lg:col-span-7">
          {/* Versión móvil y tableta: composición apilada sin solapamientos */}
          <div className="flex flex-col gap-4 lg:hidden">
            <div className="overflow-hidden rounded-brand-24 shadow-xl">
              <img
                src="/assets/photos/students-in-discussion.webp"
                alt="Estudiantes universitarios revisando sus finanzas en una tableta"
                className="aspect-[16/10] w-full object-cover object-center"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-start">
              <OnlineBankingMockup />
              <TransferNotificationCard />
            </div>
          </div>

          {/* Versión escritorio: fotografía con recorte de isotipo y elementos flotantes */}
          <div className="relative hidden min-h-[480px] items-center justify-center lg:flex xl:min-h-[500px]">
            <svg
              viewBox="0 0 78 68"
              role="img"
              aria-label="Estudiantes universitarios revisando sus finanzas en una tableta"
              className="mr-auto w-full max-w-[540px] drop-shadow-2xl xl:ml-6 xl:max-w-[560px]"
            >
              <defs>
                <clipPath id="hero-isotype-clip">
                  <path d={ISOTYPE_PATH} />
                </clipPath>
                <linearGradient id="hero-photo-tint" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#085F63" stopOpacity="0.45" />
                  <stop offset="55%" stopColor="#085F63" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#054447" stopOpacity="0.5" />
                </linearGradient>
              </defs>
              <g clipPath="url(#hero-isotype-clip)">
                <image
                  href="/assets/photos/students-in-discussion.webp"
                  width="78"
                  height="68"
                  preserveAspectRatio="xMidYMid slice"
                />
                <rect width="78" height="68" fill="url(#hero-photo-tint)" />
              </g>
            </svg>

            <TransferNotificationCard className="absolute bottom-10 left-0 z-10 w-[265px] xl:bottom-14 xl:w-[290px]" />
            <OnlineBankingMockup className="absolute right-0 bottom-2 z-20" />
          </div>
        </div>
      </div>
    </section>
  )
}
