import {
  ArrowDownToLine,
  ArrowLeftRight,
  ArrowUpFromLine,
  Award,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { BANK_INFO, SERVICES } from '../../../data/institutionalData'
import BrandIsotype from './BrandIsotype'

const SERVICE_ICONS = {
  transferencias: ArrowLeftRight,
  matricula: GraduationCap,
  depositos: ArrowDownToLine,
  retiros: ArrowUpFromLine,
  becas: Award,
}

/**
 * Franja de accesos rápidos (1281:3552) y aviso de seguridad (1281:3588).
 */
export default function QuickServicesStrip() {
  return (
    <section
      aria-label="Accesos rápidos a servicios y aviso de seguridad"
      className="relative z-10 mx-auto -mt-5 max-w-7xl px-5 md:-mt-7 md:px-8 lg:-mt-10 lg:px-12"
    >
      {/* Tarjeta flotante de 5 accesos rápidos */}
      <nav
        aria-label="Servicios principales"
        className="grid grid-cols-2 gap-3 rounded-brand-20 border border-surface-mint bg-brand-background p-3 shadow-[0_6px_24px_rgba(8,95,99,0.06)] sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-surface-mint lg:p-3.5"
      >
        {SERVICES.map((service) => {
          const Icon = SERVICE_ICONS[service.id] ?? ArrowLeftRight
          return (
            <Link
              key={service.id}
              to={service.ctaRoute}
              className="group flex min-h-11 flex-col items-start gap-2.5 rounded-brand-12 border border-surface-mint bg-surface-soft p-3.5 transition-colors last:col-span-2 last:flex-row last:items-center hover:border-border-light hover:bg-surface-mint/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary sm:last:col-span-1 sm:last:flex-col sm:last:items-start lg:flex-row lg:items-center lg:gap-3 lg:border-0 lg:bg-transparent lg:px-4 lg:py-3 lg:last:flex-row lg:last:items-center lg:hover:bg-surface-soft"
            >
              <span
                aria-hidden="true"
                className="relative flex h-10 w-12 shrink-0 items-center justify-center"
              >
                <BrandIsotype className="absolute inset-0 size-full text-brand-secondary/30 transition-colors group-hover:text-brand-secondary/45" />
                <Icon size={18} strokeWidth={1.5} className="relative text-brand-primary/35" />
              </span>
              <div className="min-w-0">
                <p className="text-sm leading-5 font-normal text-brand-primary/80">
                  {service.shortTitle}
                </p>
                <p className="text-xs leading-4 font-normal text-brand-primary/70">
                  {service.highlight}
                </p>
              </div>
            </Link>
          )
        })}
      </nav>

      {/* Aviso institucional de seguridad (1281:3588) */}
      <div
        role="note"
        aria-label="Aviso de seguridad bancaria"
        className="mt-6 flex items-start gap-3 rounded-brand-12 bg-surface-mint px-5 py-4 text-sm leading-5 font-normal text-brand-primary/80 md:items-center md:px-6 lg:mt-8"
      >
        <ShieldCheck
          size={18}
          strokeWidth={1.5}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-brand-primary/35 md:mt-0"
        />
        <p className="font-normal">
          Por tu seguridad: {BANK_INFO.securityNotice}
        </p>
      </div>
    </section>
  )
}
