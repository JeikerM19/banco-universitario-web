import Button from '../../../components/ui/Button'
import { BANKING_LINKS, BANK_INFO } from '../../../data/institutionalData'
import BrandIsotype, { ISOTYPE_PATH } from './BrandIsotype'
import OnlineBankingMockup, { TransferNotificationCard } from './OnlineBankingMockup'

const HERO_DESCRIPTION = `${BANK_INFO.mission.split('. ')[0]}.`

/**
 * Sección Hero principal fiel a 1_Inicio_Desktop 2 (1281:3483).
 * Monta una única instancia de OnlineBankingMockup y TransferNotificationCard en el DOM.
 */
export default function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative overflow-hidden bg-brand-primary text-white"
    >
      {/* Formas decorativas sutiles en el fondo */}
      <BrandIsotype className="pointer-events-none absolute -top-10 -right-16 hidden w-[420px] text-white/5 lg:block" />
      <BrandIsotype className="pointer-events-none absolute bottom-10 left-[44%] hidden w-[190px] text-white/5 lg:block" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 pt-9 pb-14 md:px-8 md:pt-10 md:pb-16 lg:grid-cols-12 lg:gap-6 lg:px-12 lg:pt-6 lg:pb-20">
        {/* Columna izquierda: texto y CTAs */}
        <div className="flex flex-col items-start lg:col-span-5">
          <p className="text-xs leading-4 font-normal tracking-[0.04em] text-white/85 uppercase">
            {BANK_INFO.name} · {BANK_INFO.yearsInMarket} años en el mercado
          </p>

          <h1
            id="home-hero-heading"
            className="mt-4 text-[32px] leading-[1.18] font-normal text-white md:text-[36px] md:leading-[1.2] lg:text-[40px] lg:leading-[48px]"
          >
            Finanzas ágiles
            <br />
            para tu vida
            <br />
            <span className="text-brand-secondary">universitaria.</span>
          </h1>

          <p className="mt-5 max-w-md text-base leading-6 font-normal text-white/85">
            {HERO_DESCRIPTION}
          </p>

          <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Button
              to={BANKING_LINKS.login}
              variant="inverse"
              className="w-full sm:w-auto"
            >
              Ir a la banca en línea
            </Button>
            <Button
              to="/servicios"
              variant="onBrand"
              className="w-full sm:w-auto"
            >
              Conocer servicios
            </Button>
          </div>
        </div>

        {/* Columna derecha: fotografía con forma de isotipo + tarjeta + mockup (instancia única) */}
        <div className="relative lg:col-span-7">
          <div className="flex flex-col gap-4 lg:relative lg:block lg:min-h-[465px]">
            {/* Fotografía principal con recorte de isotipo */}
            <div className="relative overflow-hidden rounded-brand-24 lg:mr-10 lg:overflow-visible lg:rounded-none">
              <svg
                viewBox="0 0 78 64"
                role="img"
                aria-label="Estudiantes universitarios revisando sus finanzas en una tableta"
                className="block w-full max-w-full drop-shadow-xl lg:ml-6 lg:max-w-[540px]"
              >
                <defs>
                  <clipPath id="hero-isotype-clip">
                    <path d={ISOTYPE_PATH} />
                  </clipPath>
                  <linearGradient id="hero-photo-tint" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="var(--color-brand-primary)" stopOpacity="0.35" />
                    <stop offset="55%" stopColor="var(--color-brand-primary)" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="var(--color-brand-primary-hover)" stopOpacity="0.45" />
                  </linearGradient>
                </defs>
                <g clipPath="url(#hero-isotype-clip)">
                  <image
                    href="/assets/photos/students-in-discussion.webp"
                    width="78"
                    height="64"
                    preserveAspectRatio="xMidYMin slice"
                  />
                  <rect width="78" height="64" fill="url(#hero-photo-tint)" />
                </g>
              </svg>
            </div>

            {/* Tarjeta de notificación y mockup (1 sola instancia en el DOM) */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-start lg:contents">
              <TransferNotificationCard className="lg:absolute lg:bottom-12 lg:-left-2 lg:z-10 lg:w-[290px]" />
              <OnlineBankingMockup className="lg:absolute lg:right-0 lg:bottom-2 lg:z-20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
