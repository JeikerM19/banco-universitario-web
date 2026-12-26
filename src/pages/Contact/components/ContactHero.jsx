import { Clock } from 'lucide-react'
import { BANK_INFO, CONTACT_INFO } from '../../../data/institutionalData'

const ISOTYPE_PATH =
  'M1.3 41.1V19.5C1.3 9.2 6.8 0.4 20 0.4C38.5 0.4 55.2 1.8 66.2 7.2C73.4 11.2 77.5 18.6 77.5 24.1C77.5 29.8 73.1 35.8 64.5 40.9C50.4 49.4 33.4 63.4 16.5 63.4C7.2 63.4 1.3 56.8 1.3 46.8V41.1Z'

function IsotypeMark({ className }) {
  return (
    <svg viewBox="0 0 78 64" fill="none" aria-hidden="true" className={className}>
      <path d={ISOTYPE_PATH} fill="currentColor" />
    </svg>
  )
}

/**
 * Hero de la vista Contacto fiel a 4_Contacto_Desktop 1 (1281:3373)
 * con variante compacta sin foto en móvil/tablet y tarjeta de horario (1281:3389).
 */
export default function ContactHero() {
  return (
    <div className="relative">
      <section
        aria-labelledby="contact-hero-heading"
        className="relative overflow-hidden bg-brand-primary text-white"
      >
        {/* Isotipos decorativos sutiles a la izquierda (1281:3374 y 1281:3375) */}
        <IsotypeMark className="pointer-events-none absolute -top-14 -left-14 w-80 text-white/5" />
        <IsotypeMark className="pointer-events-none absolute top-28 left-10 w-48 text-brand-secondary/10" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
          {/* Columna izquierda: eyebrow con isotipo, titular y descripción */}
          <div className="relative z-10 flex flex-col justify-center gap-5 px-5 pt-10 pb-14 md:px-8 md:pt-12 md:pb-16 lg:col-span-6 lg:py-16 lg:pr-10 lg:pl-12">
            <div className="flex items-center gap-2">
              <IsotypeMark className="w-2.5 shrink-0 text-brand-secondary/60" />
              <p className="text-xs leading-4 font-normal tracking-wider text-white/85 uppercase">
                {BANK_INFO.name} · Canales oficiales
              </p>
            </div>

            <h1
              id="contact-hero-heading"
              className="text-3xl leading-tight font-normal text-white md:text-4xl lg:text-[40px] lg:leading-[48px]"
            >
              Estamos aquí
              <br />
              <span className="text-brand-secondary">para ayudarte.</span>
            </h1>

            <div className="flex max-w-lg flex-col gap-1 text-base leading-6 font-normal text-white/85">
              <p>
                Comunícate con nuestro equipo a través de nuestros canales
                presenciales, telefónicos o digitales.
              </p>
              <p>
                Respondemos todas tus dudas sobre transferencias, pago de
                matrícula o servicios del campus.
              </p>
            </div>
          </div>

          {/* Columna derecha (solo desktop): foto exacta de Figma con degradado */}
          <div className="relative hidden overflow-hidden lg:col-span-6 lg:block lg:min-h-[380px]">
            <img
              src="/assets/photos/bank-team-at-work.webp"
              alt="Equipo de atención del Banco Universitario trabajando con computadoras portátiles"
              className="absolute inset-0 size-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-r from-brand-primary/95 via-brand-primary/25 via-45% to-transparent"
            />
          </div>
        </div>
      </section>

      {/* Tarjeta flotante de horario de atención con opacidad 75% fiel a Figma (1281:3389) */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
        <div className="-mt-7 flex max-w-[500px] items-center gap-4 rounded-brand-16 border border-brand-primary/15 bg-brand-background/75 px-6 py-5 shadow-md backdrop-blur-xs lg:-mt-10">
          <span
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center rounded-brand-20 bg-brand-secondary/30 text-brand-primary/35"
          >
            <Clock size={20} strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <p className="text-xs leading-4 font-normal text-brand-primary/80">
              Horario de atención
            </p>
            <p className="mt-0.5 text-sm leading-5 font-normal text-brand-primary/80">
              {CONTACT_INFO.schedule}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
