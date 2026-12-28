import { Shield } from 'lucide-react'
import { BANK_INFO } from '../../../data/institutionalData'
import ContactIsotype from './ContactIsotype'

/**
 * Franja "Comunidad Universitaria" (1281:3460) y banner de Atención Segura (1281:3470).
 */
export default function CommunityAndSecuritySection() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-14 md:px-8 lg:px-12 lg:pb-16">
      {/* Franja Comunidad Universitaria */}
      <section
        aria-labelledby="contact-community-heading"
        className="relative flex min-h-[260px] items-center overflow-hidden rounded-brand-20 bg-brand-primary text-white md:min-h-[280px]"
      >
        <img
          src="/assets/photos/bank-team-at-work.webp"
          alt="Estudiantes y asesores colaborando con computadoras portátiles"
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-brand-primary/90 via-brand-primary/70 via-55% to-brand-primary/35 md:via-40% md:to-70% md:to-transparent"
        />
        <ContactIsotype className="pointer-events-none absolute -top-10 -left-10 w-64 text-white/5" />

        <div className="relative z-10 flex max-w-xl flex-col gap-4 px-6 py-10 md:px-14 md:py-12">
          <div className="flex items-center gap-2">
            <ContactIsotype className="w-2.5 shrink-0 text-brand-secondary/60" />
            <p className="text-xs leading-4 font-normal tracking-wider text-white/85 uppercase">
              Comunidad universitaria
            </p>
          </div>

          <h2
            id="contact-community-heading"
            className="text-2xl leading-8 font-normal text-white md:text-[32px] md:leading-[40px]"
          >
            Conectamos a estudiantes con soluciones reales.
          </h2>

          <p className="max-w-md text-sm leading-5 font-normal text-white/85">
            Más de {BANK_INFO.yearsInMarket} años respaldando a la comunidad
            universitaria venezolana con servicios financieros ágiles y sin
            comisiones entre estudiantes.
          </p>
        </div>
      </section>

      {/* Banner inferior de Atención Segura */}
      <div
        role="note"
        aria-label="Aviso de atención segura"
        className="mt-8 flex items-start gap-4 rounded-brand-12 border border-brand-primary/15 bg-brand-secondary/30 px-5 py-4 md:items-center md:gap-5 md:px-7"
      >
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-brand-20 bg-brand-primary/12 text-brand-primary/30"
        >
          <Shield size={20} strokeWidth={1.5} />
        </span>
        <p className="text-sm leading-5 font-normal text-brand-primary/80">
          {BANK_INFO.contactSecurityNotice}
        </p>
      </div>
    </div>
  )
}
