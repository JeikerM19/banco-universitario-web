import {
  ArrowLeftRight,
  Check,
  ChevronRight,
  ReceiptText,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { BANKING_LINKS } from '../../../data/institutionalData'
import BrandIsotype from './BrandIsotype'

const MOCKUP_ACTIONS = [
  { label: 'Transferir', to: BANKING_LINKS.login, Icon: ArrowLeftRight },
  { label: 'Movimientos', to: BANKING_LINKS.login, Icon: ReceiptText },
  { label: 'Contactos', to: '/contacto', Icon: Users },
]

/**
 * Tarjeta flotante de confirmación mostrada junto al mockup en el Hero.
 */
export function TransferNotificationCard({ className = '' }) {
  return (
    <div
      className={`flex items-center gap-3 rounded-brand-16 border border-surface-mint bg-brand-background px-4 py-3 shadow-lg ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-mint text-brand-primary"
      >
        <Check size={18} strokeWidth={2.5} />
      </span>
      <div className="min-w-0">
        <p className="text-sm leading-5 font-medium text-brand-primary">
          Transferencia enviada
        </p>
        <p className="text-xs leading-4 text-brand-primary/75">
          Entre estudiantes · Sin comisión
        </p>
      </div>
    </div>
  )
}

/**
 * Mockup interactivo del teléfono de Banca en Línea para el Hero principal.
 */
export default function OnlineBankingMockup({ className = '' }) {
  return (
    <aside
      aria-label="Vista previa de Banca en línea"
      className={`w-full rounded-brand-20 border border-white/60 bg-brand-background p-2.5 shadow-xl lg:w-[196px] ${className}`.trim()}
    >
      {/* Cabecera del teléfono */}
      <div className="flex items-center gap-2 rounded-brand-12 bg-brand-primary px-3 py-3 text-white">
        <BrandIsotype className="h-5 w-auto shrink-0 text-brand-secondary" />
        <span className="truncate text-xs leading-4 font-medium text-white/95">
          Banca en línea
        </span>
      </div>

      {/* Saldo disponible */}
      <div className="mt-2 rounded-brand-12 bg-surface-mint px-3 py-2.5">
        <p className="text-xs leading-4 text-brand-primary/80">
          Saldo disponible
        </p>
        <p
          aria-label="Saldo oculto por seguridad"
          className="mt-0.5 text-xl leading-7 tracking-[0.15em] text-brand-primary"
        >
          ••••••
        </p>
      </div>

      {/* Accesos rápidos */}
      <nav aria-label="Accesos rápidos de banca en línea" className="mt-2 flex flex-col gap-1.5">
        {MOCKUP_ACTIONS.map(({ label, to, Icon }) => (
          <Link
            key={label}
            to={to}
            className="group flex min-h-11 items-center gap-2.5 rounded-brand-12 border border-surface-mint bg-brand-background px-2.5 py-1.5 text-brand-primary transition-colors hover:border-border-light hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary lg:min-h-[38px]"
          >
            <span
              aria-hidden="true"
              className="flex size-7 shrink-0 items-center justify-center rounded-brand-8 bg-surface-mint text-brand-primary transition-colors group-hover:bg-brand-secondary/25"
            >
              <Icon size={14} />
            </span>
            <span className="flex-1 truncate text-xs leading-4 font-medium text-brand-primary/90">
              {label}
            </span>
            <ChevronRight
              size={14}
              aria-hidden="true"
              className="shrink-0 text-brand-primary/50 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-primary"
            />
          </Link>
        ))}
      </nav>
    </aside>
  )
}
