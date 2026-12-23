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
 * Franja de accesos rápidos a los 5 servicios oficiales y aviso de seguridad.
 */
export default function QuickServicesStrip() {
  return (
    <section
      aria-label="Accesos rápidos a servicios y aviso de seguridad"
      className="relative z-10 mx-auto -mt-6 max-w-7xl px-5 md:-mt-8 md:px-8 lg:-mt-12 lg:px-12"
    >
      {/* Tarjeta flotante de 5 accesos rápidos */}
      <nav
        aria-label="Servicios principales"
        className="grid grid-cols-2 gap-3 rounded-brand-20 border border-surface-mint bg-brand-background p-3 shadow-lg sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-surface-mint lg:p-3"
      >
        {SERVICES.map((service) => {
          const Icon = SERVICE_ICONS[service.id] ?? ArrowLeftRight
          return (
            <Link
              key={service.id}
              to={service.ctaRoute}
              className="group flex min-h-11 flex-col items-start gap-2.5 rounded-brand-12 border border-surface-mint bg-surface-soft p-3.5 transition-colors last:col-span-2 last:flex-row last:items-center hover:border-border-light hover:bg-surface-mint/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary sm:last:col-span-1 sm:last:flex-col sm:last:items-start lg:flex-row lg:items-center lg:gap-3 lg:border-0 lg:bg-transparent lg:px-4 lg:py-3.5 lg:last:flex-row lg:last:items-center lg:hover:bg-surface-soft"
            >
              <span
                aria-hidden="true"
                className="relative flex size-10 shrink-0 items-center justify-center"
              >
                <BrandIsotype className="absolute inset-0 size-full text-surface-mint transition-colors group-hover:text-brand-secondary/30" />
                <Icon size={18} className="relative text-brand-primary" />
              </span>
              <div className="min-w-0">
                <p className="text-sm leading-5 font-medium text-brand-primary">
                  {service.shortTitle}
                </p>
                <p className="text-xs leading-4 text-brand-primary/75">
                  {service.highlight}
                </p>
              </div>
            </Link>
          )
        })}
      </nav>

      {/* Aviso institucional de seguridad */}
      <div
        role="note"
        aria-label="Aviso de seguridad bancaria"
        className="mt-6 flex items-start gap-3 rounded-brand-12 border border-border-light/60 border-l-4 border-l-brand-secondary bg-surface-mint/65 px-4 py-3.5 text-sm leading-5 text-brand-primary/90 md:items-center md:px-6 lg:mt-8 lg:border-l lg:border-l-border-light/60"
      >
        <ShieldCheck
          size={18}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-brand-primary md:mt-0"
        />
        <p>
          <strong className="font-semibold text-brand-primary">
            Por tu seguridad:
          </strong>{' '}
          {BANK_INFO.securityNotice}
        </p>
      </div>
    </section>
  )
}
